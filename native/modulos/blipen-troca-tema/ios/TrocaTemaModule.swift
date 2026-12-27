import ExpoModulesCore
import UIKit

public class TrocaTemaModule: Module {
  public func definition() -> ModuleDefinition {
    Name("BlipenTrocaTema")

    AsyncFunction("segura") { (vez: Int) -> Bool in
      TelaAntiga.segura(vez)
    }.runOnQueue(.main)

    Function("abre") { (vez: Int, x: Double, y: Double, duracao: Double, curva: [Double]) in
      DispatchQueue.main.async { TelaAntiga.abre(vez, em: CGPoint(x: x, y: y), duracao: duracao / 1000, curva: curva) }
    }

    Function("solta") { (vez: Int) in
      DispatchQueue.main.async { TelaAntiga.solta(vez) }
    }

    // O app saiu da frente: a imagem da tela não fica guardada enquanto ele está atrás.
    OnAppEntersBackground {
      DispatchQueue.main.async { TelaAntiga.tira() }
    }
  }
}

/// A imagem da tela no tema antigo, por cima do app, com um buraco redondo que cresce.
/// `snapshotView` não gera arquivo nem bytes para o app: a imagem fica com o sistema e some junto com a view.
final class TelaAntiga: UIView {
  private static var atual: TelaAntiga?
  /// A última vez que não pode mais aparecer, porque o tema já trocou sem ela.
  private static var vencida = 0
  /// Se o JavaScript não pedir o círculo, a tela não pode ficar presa atrás da imagem.
  private static let prazo = 0.6

  private let vez: Int
  private let tamanho: CGSize
  private var escuta: NSObjectProtocol?

  static func segura(_ vez: Int) -> Bool {
    guard vez > vencida, UIApplication.shared.applicationState == .active,
          let janela = janela(), let imagem = janela.snapshotView(afterScreenUpdates: false) else { return false }
    let nova = TelaAntiga(vez: vez, imagem: imagem, em: janela)
    // Tocaram de novo no meio: a imagem nova já mostra o círculo anterior pela metade, e continua dali.
    atual?.sai()
    atual = nova
    DispatchQueue.main.asyncAfter(deadline: .now() + prazo) { [weak nova] in
      if let nova, nova.layer.mask == nil { nova.sai() }
    }
    return true
  }

  static func abre(_ vez: Int, em centro: CGPoint, duracao: Double, curva: [Double]) {
    guard let tela = atual, tela.vez == vez else { return }
    // Dois quadros: o tempo de o tema novo ser desenhado por baixo.
    Quadros.espera(2) { [weak tela] in tela?.cresce(de: centro, duracao: duracao, curva: curva) }
  }

  static func solta(_ vez: Int) {
    vencida = max(vencida, vez)
    if atual?.vez == vez { tira() }
  }

  static func tira() { atual?.sai() }

  private init(vez: Int, imagem: UIView, em janela: UIWindow) {
    self.vez = vez
    tamanho = janela.bounds.size
    super.init(frame: janela.bounds)
    autoresizingMask = [.flexibleWidth, .flexibleHeight]
    // O toque e o leitor de tela passam direto para o app.
    isUserInteractionEnabled = false
    accessibilityElementsHidden = true
    imagem.frame = bounds
    addSubview(imagem)
    janela.addSubview(self)
    escuta = NotificationCenter.default.addObserver(forName: UIApplication.willResignActiveNotification, object: nil, queue: nil) { [weak self] _ in
      self?.sai()
    }
  }

  required init?(coder: NSCoder) { nil }

  override func layoutSubviews() {
    super.layoutSubviews()
    // A janela mudou de tamanho (o aparelho girou ou dobrou): a imagem não serve mais.
    if bounds.size != tamanho { sai() }
  }

  private func cresce(de centro: CGPoint, duracao: Double, curva: [Double]) {
    guard superview != nil, curva.count == 4 else { return sai() }
    let raio = hypot(max(centro.x, bounds.width - centro.x), max(centro.y, bounds.height - centro.y))
    let buraco = { (r: CGFloat) -> CGPath in
      let caminho = CGMutablePath()
      caminho.addRect(self.bounds)
      caminho.addEllipse(in: CGRect(x: centro.x - r, y: centro.y - r, width: 2 * r, height: 2 * r))
      return caminho
    }
    let mascara = CAShapeLayer()
    mascara.frame = bounds
    mascara.fillRule = .evenOdd
    mascara.path = buraco(raio)
    layer.mask = mascara

    let abre = CABasicAnimation(keyPath: "path")
    // Um raio de zero mudaria o desenho do caminho, e os dois não se ligariam.
    abre.fromValue = buraco(0.01)
    abre.toValue = mascara.path
    abre.duration = duracao
    abre.timingFunction = CAMediaTimingFunction(controlPoints: Float(curva[0]), Float(curva[1]), Float(curva[2]), Float(curva[3]))
    CATransaction.begin()
    CATransaction.setCompletionBlock { [weak self] in self?.sai() }
    mascara.add(abre, forKey: nil)
    CATransaction.commit()
  }

  private func sai() {
    if let escuta { NotificationCenter.default.removeObserver(escuta) }
    escuta = nil
    removeFromSuperview()
    if TelaAntiga.atual === self { TelaAntiga.atual = nil }
  }

  private static func janela() -> UIWindow? {
    UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .first { $0.activationState == .foregroundActive }?
      .windows.first { $0.windowLevel == .normal && $0.isKeyWindow }
  }
}

/// Conta quadros desenhados e então segue.
private final class Quadros {
  private var faltam: Int
  private let depois: () -> Void

  static func espera(_ quantos: Int, _ depois: @escaping () -> Void) {
    let contador = Quadros(quantos, depois)
    CADisplayLink(target: contador, selector: #selector(passa)).add(to: .main, forMode: .common)
  }

  private init(_ quantos: Int, _ depois: @escaping () -> Void) {
    faltam = quantos
    self.depois = depois
  }

  @objc private func passa(_ relogio: CADisplayLink) {
    faltam -= 1
    if faltam >= 0 { return }
    relogio.invalidate()
    depois()
  }
}
