package com.blipen.ui.trocatema

import android.os.Handler
import android.os.Looper
import expo.modules.kotlin.Promise
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class TrocaTemaModule : Module() {
  private val principal = Handler(Looper.getMainLooper())

  override fun definition() = ModuleDefinition {
    Name("BlipenTrocaTema")

    AsyncFunction("segura") { vez: Int, promessa: Promise ->
      val activity = appContext.currentActivity
      if (activity == null) promessa.resolve(false) else TelaAntiga.segura(activity, vez) { promessa.resolve(it) }
    }.runOnQueue(Queues.MAIN)

    // x e y chegam em pontos (dp).
    Function("abre") { vez: Int, x: Double, y: Double, duracao: Double, curva: List<Double> ->
      principal.post { TelaAntiga.abre(vez, x.toFloat(), y.toFloat(), duracao.toLong(), curva.map { it.toFloat() }) }
      Unit
    }

    Function("solta") { vez: Int ->
      principal.post { TelaAntiga.solta(vez) }
      Unit
    }

    // O app saiu da frente: a imagem da tela não fica guardada enquanto ele está atrás.
    OnActivityEntersBackground { principal.post { TelaAntiga.tira() } }
  }
}
