import ExpoModulesCore
import UIKit

/// Faz o app achar que o aparelho está com outro tamanho de letra. Só do exemplo: um app de verdade segue o aparelho.
public class LetraModule: Module {
  static var escolhida: UIContentSizeCategory?
  private static let troca: Void = {
    guard
      let original = class_getInstanceMethod(UIApplication.self, #selector(getter: UIApplication.preferredContentSizeCategory)),
      let nossa = class_getInstanceMethod(UIApplication.self, #selector(getter: UIApplication.letraDoExemplo))
    else { return }
    method_exchangeImplementations(original, nossa)
  }()

  public func definition() -> ModuleDefinition {
    Name("ExemploLetra")
    AsyncFunction("muda") { (escala: Double) in
      _ = LetraModule.troca
      LetraModule.escolhida = escala >= 2 ? .accessibilityLarge : escala > 1 ? .extraExtraExtraLarge : .large
      NotificationCenter.default.post(
        name: UIContentSizeCategory.didChangeNotification, object: UIApplication.shared,
        userInfo: [UIContentSizeCategory.newValueUserInfoKey: UIApplication.shared.preferredContentSizeCategory])
    }.runOnQueue(.main)
  }
}

extension UIApplication {
  // Depois da troca, este nome chama a resposta original do sistema.
  @objc var letraDoExemplo: UIContentSizeCategory { LetraModule.escolhida ?? self.letraDoExemplo }
}
