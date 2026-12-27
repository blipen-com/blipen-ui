package com.blipen.ui.relevo

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.NinePatch
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Rect
import android.graphics.RectF
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.views.ExpoView
import java.nio.ByteBuffer
import java.nio.ByteOrder

private class Sombra(val dentro: Boolean, val x: Float, val y: Float, val borrao: Float, val cor: Int)

private data class Pedido(val sombra: String, val cor: Int, val raio: Float, val margem: Float, val largura: Float, val altura: Float, val densidade: Float)

/**
 * Uma imagem para cada relevo, dividida por todas as peças iguais. São poucas: a linha, nos dois estados e nos dois temas.
 * O canvas de software aceita o borrão em qualquer versão do Android, também por dentro. Só a linha principal mexe aqui.
 */
private object Moldes {
  private val guardados = HashMap<Pedido, NinePatch>()

  /** Um trecho fora do formato não vira sombra. */
  private fun le(texto: String, d: Float) = texto.split(';').mapNotNull { trecho ->
    val n = trecho.split(',').mapNotNull { it.toFloatOrNull() }
    if (n.size != 8) null
    else Sombra(n[0] == 1f, n[1] * d, n[2] * d, n[3] * d, Color.argb(Math.round(n[7] * 255), n[4].toInt(), n[5].toInt(), n[6].toInt()))
  }

  private fun tinta(s: Sombra) = Paint(Paint.ANTI_ALIAS_FLAG).apply {
    color = s.cor
    // O desvio do borrão do CSS é metade do raio dele. O Android recebe o raio, e a conta de um para o outro é a do Skia.
    val desvio = s.borrao / 2
    if (desvio > 0.5f) maskFilter = BlurMaskFilter((desvio - 0.5f) / 0.57735f, BlurMaskFilter.Blur.NORMAL)
  }

  fun molde(p: Pedido): NinePatch = guardados.getOrPut(p) {
    val d = p.densidade
    val m = p.margem * d
    val w = Math.round((p.largura + 2 * p.margem) * d)
    val h = Math.round((p.altura + 2 * p.margem) * d)
    val peca = RectF(m, m, w - m, h - m)
    val r = minOf(p.raio * d, peca.width() / 2, peca.height() / 2)
    val imagem = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
    val tela = Canvas(imagem)
    val forma = Path().apply { addRoundRect(peca, r, r, Path.Direction.CW) }
    val fora = Path().apply {
      addRect(-1f, -1f, w + 1f, h + 1f, Path.Direction.CW)
      addPath(forma)
      fillType = Path.FillType.EVEN_ODD
    }
    // No CSS, a primeira sombra da lista fica por cima.
    val sombras = le(p.sombra, d).reversed()
    for (s in sombras.filter { !it.dentro }) {
      tela.save()
      tela.clipPath(fora)
      tela.drawPath(Path(forma).apply { offset(s.x, s.y) }, tinta(s))
      tela.restore()
    }
    tela.drawPath(forma, Paint(Paint.ANTI_ALIAS_FLAG).apply { color = p.cor })
    for (s in sombras.filter { it.dentro }) {
      tela.save()
      tela.clipPath(forma)
      val anel = Path().apply {
        addRect(-3 * m, -3 * m, w + 3 * m, h + 3 * m, Path.Direction.CW)
        addPath(Path(forma).apply { offset(s.x, s.y) })
        fillType = Path.FillType.EVEN_ODD
      }
      tela.drawPath(anel, tinta(s))
      tela.restore()
    }
    NinePatch(imagem, meio(w, h))
  }

  /** O que estica: um ponto no meio de cada lado, no formato que o Android lê (`Res_png_9patch`). */
  private fun meio(w: Int, h: Int): ByteArray {
    val b = ByteBuffer.allocate(32 + 4 * 2 + 4 * 2 + 4 * 9).order(ByteOrder.nativeOrder())
    b.put(1).put(2).put(2).put(9)
    repeat(7) { b.putInt(0) }
    b.putInt(w / 2).putInt(w / 2 + 1).putInt(h / 2).putInt(h / 2 + 1)
    // Sem dica de cor para nenhum dos nove pedaços.
    repeat(9) { b.putInt(1) }
    return b.array()
  }
}

class RelevoView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  var sombra = ""
  var raio = 0f
  var cor = 0
  var margem = 0f
  var caixa: List<Float> = emptyList()
  private var molde: NinePatch? = null
  private val onde = Rect()

  init {
    setWillNotDraw(false)
  }

  fun aplica() {
    if (caixa.size != 2 || caixa[0] <= 0f || caixa[1] <= 0f) return
    molde = Moldes.molde(Pedido(sombra, cor, raio, margem, caixa[0], caixa[1], resources.displayMetrics.density))
    invalidate()
  }

  override fun onDraw(canvas: Canvas) {
    super.onDraw(canvas)
    onde.set(0, 0, width, height)
    molde?.draw(canvas, onde)
  }
}
