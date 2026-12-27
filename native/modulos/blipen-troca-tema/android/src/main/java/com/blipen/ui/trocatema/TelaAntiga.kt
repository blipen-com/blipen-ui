package com.blipen.ui.trocatema

import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.animation.ValueAnimator
import android.annotation.SuppressLint
import android.app.Activity
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Path
import android.os.Handler
import android.os.Looper
import android.view.PixelCopy
import android.view.View
import android.view.ViewGroup
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.animation.PathInterpolator
import kotlin.math.hypot
import kotlin.math.max

/**
 * A imagem da tela no tema antigo, por cima do app, com um buraco redondo que cresce.
 * A imagem é um Bitmap só na memória, sem arquivo nem log, apagado quando a view sai da janela.
 */
@SuppressLint("ViewConstructor")
internal class TelaAntiga private constructor(activity: Activity, private val vez: Int, private var imagem: Bitmap?) : View(activity) {
  private val buraco = Path()
  private var cresce: ValueAnimator? = null
  private var pedido = false

  init {
    // Sem clique, o toque passa direto para o app. O leitor de tela também não a vê.
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
  }

  override fun onDraw(canvas: Canvas) {
    val imagem = imagem ?: return
    if (!buraco.isEmpty) canvas.clipOutPath(buraco)
    canvas.drawBitmap(imagem, 0f, 0f, null)
  }

  override fun onSizeChanged(w: Int, h: Int, antesW: Int, antesH: Int) {
    // A janela mudou de tamanho (o aparelho girou, dobrou ou dividiu a tela): a imagem não serve mais.
    val imagem = imagem ?: return
    if (w != imagem.width || h != imagem.height) post { sai() }
  }

  override fun onWindowFocusChanged(comFoco: Boolean) {
    super.onWindowFocusChanged(comFoco)
    if (!comFoco) sai()
  }

  override fun onDetachedFromWindow() {
    super.onDetachedFromWindow()
    cresce?.cancel()
    // Zerada antes de soltar: a imagem pode mostrar algo privado.
    imagem?.apply { eraseColor(0); recycle() }
    imagem = null
  }

  private fun abre(x: Float, y: Float, duracao: Long, curva: List<Float>) {
    if (!isAttachedToWindow || curva.size != 4) return sai()
    val raio = hypot(max(x, width - x), max(y, height - y))
    cresce = ValueAnimator.ofFloat(0f, raio).apply {
      duration = duracao
      interpolator = PathInterpolator(curva[0], curva[1], curva[2], curva[3])
      addUpdateListener {
        buraco.rewind()
        buraco.addCircle(x, y, it.animatedValue as Float, Path.Direction.CW)
        invalidate()
      }
      addListener(object : AnimatorListenerAdapter() {
        override fun onAnimationEnd(animation: Animator) = sai()
      })
      start()
    }
  }

  private fun sai() {
    if (atual === this) atual = null
    // Fora do meio de um desenho ou de um aviso da janela.
    val pai = parent as? ViewGroup ?: return
    visibility = GONE
    pai.post { pai.removeView(this) }
  }

  companion object {
    private val principal = Handler(Looper.getMainLooper())
    /** Se o JavaScript não pedir o círculo, a tela não pode ficar presa atrás da imagem. */
    private const val PRAZO = 600L
    private var atual: TelaAntiga? = null
    /** A última vez que não pode mais aparecer, porque o tema já trocou sem ela. */
    private var vencida = 0

    fun segura(activity: Activity, vez: Int, pronta: (Boolean) -> Unit) {
      val janela = activity.window.decorView as? ViewGroup
      if (janela == null || janela.width == 0 || !janela.hasWindowFocus()) return pronta(false)
      val imagem = Bitmap.createBitmap(janela.width, janela.height, Bitmap.Config.ARGB_8888)
      val desiste = {
        imagem.eraseColor(0)
        imagem.recycle()
        // Se havia um círculo no meio, ele estava parado à espera desta imagem.
        tira()
        pronta(false)
      }
      // Tocaram de novo no meio: o círculo para, e a cópia espera esse quadro ser desenhado. Sem isso, ela é de um
      // quadro anterior e o círculo recua.
      val noMeio = atual?.cresce?.takeIf { it.isRunning }
      noMeio?.pause()
      val copia = { copia(activity, janela, imagem, vez, desiste, pronta) }
      if (noMeio == null) copia() else janela.postOnAnimation { janela.postOnAnimation { copia() } }
    }

    private fun copia(activity: Activity, janela: ViewGroup, imagem: Bitmap, vez: Int, desiste: () -> Unit, pronta: (Boolean) -> Unit) {
      try {
        PixelCopy.request(activity.window, imagem, { resultado ->
          // Enquanto a cópia era feita, o app pode ter saído da frente ou o tema já ter trocado sem ela.
          if (resultado != PixelCopy.SUCCESS || vez <= vencida || !janela.hasWindowFocus()) {
            desiste()
          } else {
            val nova = TelaAntiga(activity, vez, imagem)
            janela.addView(nova, ViewGroup.LayoutParams(MATCH_PARENT, MATCH_PARENT))
            // A imagem nova já mostra o círculo anterior pela metade, e continua dali.
            atual?.sai()
            atual = nova
            principal.postDelayed({ if (!nova.pedido) nova.sai() }, PRAZO)
            pronta(true)
          }
        }, principal)
      } catch (_: IllegalArgumentException) {
        // A janela ainda não tem o que copiar.
        desiste()
      }
    }

    fun abre(vez: Int, x: Float, y: Float, duracao: Long, curva: List<Float>) {
      val tela = atual?.takeIf { it.vez == vez } ?: return
      tela.pedido = true
      val pontos = tela.resources.displayMetrics.density
      // Dois quadros: o tempo de o tema novo ser desenhado por baixo.
      tela.postOnAnimation { tela.postOnAnimation { tela.abre(x * pontos, y * pontos, duracao, curva) } }
    }

    fun solta(vez: Int) {
      vencida = max(vencida, vez)
      if (atual?.vez == vez) tira()
    }

    fun tira() {
      atual?.sai()
    }
  }
}
