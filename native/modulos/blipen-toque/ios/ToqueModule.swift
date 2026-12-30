import ExpoModulesCore
import UIKit

public class ToqueModule: Module {
  public func definition() -> ModuleDefinition {
    Name("BlipenToque")

    Function("toca") { (qual: String, quanto: Double) in
      DispatchQueue.main.async { Motores.unico.toca(qual, quanto) }
    }

    // O dedo encostou: o motor acorda agora, para a resposta não atrasar.
    Function("prepara") {
      DispatchQueue.main.async { Motores.unico.prepara() }
    }
  }
}

/// Os padrões do sistema. Eles já se calam com a vibração desligada nos Ajustes e em um aparelho sem motor.
@MainActor
private final class Motores {
  static let unico = Motores()
  /// A força média: 75% de cada batida. "Certo", "erro" e "passo" têm só a do sistema.
  private static let media = 0.75
  private let seco = UIImpactFeedbackGenerator(style: .rigid)
  private let leve = UIImpactFeedbackGenerator(style: .light)
  private let macio = UIImpactFeedbackGenerator(style: .soft)
  private let escolha = UISelectionFeedbackGenerator()
  private let resposta = UINotificationFeedbackGenerator()

  func prepara() {
    seco.prepare()
    leve.prepare()
  }

  func toca(_ qual: String, _ quanto: Double) {
    switch qual {
    case "afunda": bate(seco, 0.8)
    case "afundaFirme": bate(seco, 1)
    case "sobe": bate(leve, 0.5)
    case "escolhe": bate(seco, 0.7)
    case "linha": bate(leve, 0.6)
    case "segura":
      bate(macio, 0.3 + 0.7 * min(1, max(0, quanto)))
      macio.prepare()
    case "passo":
      escolha.selectionChanged()
      escolha.prepare()
    case "certo": resposta.notificationOccurred(.success)
    case "erro": resposta.notificationOccurred(.error)
    default: break
    }
  }

  private func bate(_ motor: UIImpactFeedbackGenerator, _ forca: Double) {
    motor.impactOccurred(intensity: forca * Self.media)
  }
}
