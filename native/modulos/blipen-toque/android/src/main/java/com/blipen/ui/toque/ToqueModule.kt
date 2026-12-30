package com.blipen.ui.toque

import android.os.Build
import android.os.Handler
import android.os.Looper
import android.view.HapticFeedbackConstants as Padrao
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Os padrões do sistema, e não a vibração por tempo: cada fabricante ajusta os dele ao motor do aparelho, eles não pedem
 * permissão e se calam quando a pessoa desliga o retorno ao toque.
 */
class ToqueModule : Module() {
  private val principal = Handler(Looper.getMainLooper())

  override fun definition() = ModuleDefinition {
    Name("BlipenToque")

    // Aqui a força é a do sistema: `quanto` só muda no iPhone.
    Function("toca") { qual: String, _: Double ->
      val padrao = padraoDe(qual)
      if (padrao != null) principal.post { appContext.currentActivity?.window?.decorView?.performHapticFeedback(padrao) }
      Unit
    }

    Function("prepara") { }
  }

  private fun padraoDe(qual: String): Int? = when (qual) {
    "afunda", "afundaFirme", "escolhe" -> Padrao.VIRTUAL_KEY
    "sobe" -> Padrao.VIRTUAL_KEY_RELEASE
    "linha" -> Padrao.CONTEXT_CLICK
    "passo", "segura" -> Padrao.CLOCK_TICK
    "certo" -> if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) Padrao.CONFIRM else Padrao.CONTEXT_CLICK
    "erro" -> if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) Padrao.REJECT else Padrao.LONG_PRESS
    else -> null
  }
}
