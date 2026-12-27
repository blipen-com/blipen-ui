package com.blipen.ui.exemplo.letra

import android.content.res.Configuration
import android.view.View
import android.view.ViewGroup
import com.facebook.react.bridge.LifecycleEventListener
import com.facebook.react.bridge.ReactContext
import com.facebook.react.uimanager.DisplayMetricsHolder
import com.facebook.react.uimanager.RootView
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** Faz o app achar que o aparelho está com outro tamanho de letra. Só do exemplo: um app de verdade segue o aparelho. */
class LetraModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExemploLetra")
    AsyncFunction("muda") { escala: Double ->
      val tela = appContext.throwingActivity
      for (recursos in listOf(tela.resources, tela.applicationContext.resources)) {
        val nova = Configuration(recursos.configuration).apply { fontScale = escala.toFloat() }
        @Suppress("DEPRECATION")
        recursos.updateConfiguration(nova, recursos.displayMetrics.apply { scaledDensity = density * escala.toFloat() })
      }
      DisplayMetricsHolder.initDisplayMetrics(tela)
      tela.onConfigurationChanged(tela.resources.configuration)
      // O mesmo aviso que o JavaScript recebe quando a pessoa volta dos ajustes do aparelho.
      ((appContext.reactContext as? ReactContext)?.getNativeModule("DeviceInfo") as? LifecycleEventListener)?.onHostResume()
      mede(tela.window.decorView)
    }.runOnQueue(Queues.MAIN)
  }

  /** O React Native só lê o tamanho da letra quando a raiz dele é medida. */
  private fun mede(view: View) {
    if (view is RootView) return view.requestLayout()
    if (view is ViewGroup) for (i in 0 until view.childCount) mede(view.getChildAt(i))
  }
}
