package com.blipen.ui.relevo

import android.graphics.Color
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class RelevoModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("BlipenRelevo")

    View(RelevoView::class) {
      Prop("sombra") { vista: RelevoView, texto: String -> vista.sombra = texto }
      Prop("raio") { vista: RelevoView, raio: Float -> vista.raio = raio }
      Prop("cor") { vista: RelevoView, cor: Color -> vista.cor = cor.toArgb() }
      Prop("margem") { vista: RelevoView, margem: Float -> vista.margem = margem }
      Prop("caixa") { vista: RelevoView, caixa: List<Float> -> vista.caixa = caixa }
      OnViewDidUpdateProps { vista: RelevoView -> vista.aplica() }
    }
  }
}
