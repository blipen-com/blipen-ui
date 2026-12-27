import ExpoModulesCore
import UIKit

public class RelevoModule: Module {
  public func definition() -> ModuleDefinition {
    Name("BlipenRelevo")

    View(RelevoView.self) {
      Prop("sombra") { (vista: RelevoView, texto: String) in vista.sombra = texto }
      Prop("raio") { (vista: RelevoView, raio: Double) in vista.raio = raio }
      Prop("cor") { (vista: RelevoView, cor: UIColor) in vista.cor = cor }
      Prop("margem") { (vista: RelevoView, margem: Double) in vista.margem = margem }
      Prop("caixa") { (vista: RelevoView, caixa: [Double]) in
        vista.caixa = caixa.count == 2 ? CGSize(width: caixa[0], height: caixa[1]) : .zero
      }
      OnViewDidUpdateProps { $0.aplica() }
    }
  }
}

private struct Sombra {
  let dentro: Bool
  let x, y, borrao: CGFloat
  let cor: UIColor

  /// Um trecho fora do formato não vira sombra.
  init?(_ trecho: Substring) {
    let n = trecho.split(separator: ",").compactMap { Double($0) }.map { CGFloat($0) }
    guard n.count == 8 else { return nil }
    dentro = n[0] == 1
    x = n[1]
    y = n[2]
    borrao = n[3]
    cor = UIColor(red: n[4] / 255, green: n[5] / 255, blue: n[6] / 255, alpha: n[7])
  }
}

/// Uma imagem para cada relevo, dividida por todas as peças iguais. São poucas: a linha, nos dois estados e nos dois temas.
/// Só a linha principal mexe aqui.
private enum Moldes {
  struct Pedido: Hashable {
    let sombra: String
    let cor: UIColor
    let raio, margem, largura, altura, escala: CGFloat
  }

  static var guardados: [Pedido: CGImage] = [:]

  static func molde(_ p: Pedido) -> CGImage? {
    if let pronto = guardados[p] { return pronto }
    let formato = UIGraphicsImageRendererFormat()
    formato.scale = p.escala
    formato.opaque = false
    formato.preferredRange = .standard
    let tela = CGRect(x: 0, y: 0, width: p.largura + 2 * p.margem, height: p.altura + 2 * p.margem)
    let peca = tela.insetBy(dx: p.margem, dy: p.margem)
    let raio = min(p.raio, min(p.largura, p.altura) / 2)
    let forma = CGPath(roundedRect: peca, cornerWidth: raio, cornerHeight: raio, transform: nil)
    // A forma que faz a sombra é desenhada longe, fora da imagem: só a sombra dela aparece.
    let longe = tela.width * 3
    // No CSS, a primeira sombra da lista fica por cima.
    let sombras = p.sombra.split(separator: ";").compactMap { Sombra($0) }.reversed()
    let imagem = UIGraphicsImageRenderer(size: tela.size, format: formato).image { contexto in
      let g = contexto.cgContext
      func projeta(_ s: Sombra) {
        g.setShadow(offset: CGSize(width: s.x + longe, height: s.y), blur: s.borrao, color: s.cor.cgColor)
        g.translateBy(x: -longe, y: 0)
        g.setFillColor(UIColor.black.cgColor)
      }
      for s in sombras where !s.dentro {
        g.saveGState()
        g.addRect(tela)
        g.addPath(forma)
        g.clip(using: .evenOdd)
        projeta(s)
        g.addPath(forma)
        g.fillPath()
        g.restoreGState()
      }
      g.setFillColor(p.cor.cgColor)
      g.addPath(forma)
      g.fillPath()
      for s in sombras where s.dentro {
        g.saveGState()
        g.addPath(forma)
        g.clip()
        projeta(s)
        g.addRect(tela.insetBy(dx: -2 * p.margem, dy: -2 * p.margem))
        g.addPath(forma)
        g.fillPath(using: .evenOdd)
        g.restoreGState()
      }
    }.cgImage
    guardados[p] = imagem
    return imagem
  }
}

final class RelevoView: ExpoView {
  var sombra = ""
  var raio = 0.0
  var cor = UIColor.clear
  var margem = 0.0
  var caixa = CGSize.zero
  private let camada = CALayer()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isUserInteractionEnabled = false
    // Sem a passagem que o iOS põe sozinho em toda mudança de camada.
    camada.actions = ["contents": NSNull(), "bounds": NSNull(), "position": NSNull(), "contentsCenter": NSNull()]
    layer.addSublayer(camada)
    registerForTraitChanges([UITraitDisplayScale.self]) { (vista: RelevoView, _: UITraitCollection) in vista.aplica() }
  }

  func aplica() {
    guard caixa.width > 0, caixa.height > 0 else { return }
    let escala = traitCollection.displayScale > 0 ? traitCollection.displayScale : 3
    let pedido = Moldes.Pedido(sombra: sombra, cor: cor, raio: raio, margem: margem, largura: caixa.width, altura: caixa.height, escala: escala)
    guard let imagem = Moldes.molde(pedido) else { return }
    camada.contentsScale = escala
    camada.contents = imagem
    // Estica só um ponto do meio: os cantos e as sombras ficam do tamanho certo.
    let largura = caixa.width + 2 * margem
    let altura = caixa.height + 2 * margem
    camada.contentsCenter = CGRect(x: (largura / 2 - 0.5) / largura, y: (altura / 2 - 0.5) / altura, width: 1 / largura, height: 1 / altura)
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    camada.frame = bounds
  }
}
