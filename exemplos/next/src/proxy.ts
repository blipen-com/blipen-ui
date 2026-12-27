import { NextResponse, type NextRequest } from "next/server";

/**
 * Política de segurança de conteúdo. Cada pedido ganha um número (nonce); o Next o põe nos scripts dele, e script sem o
 * número não roda. Estilo em linha fica liberado: as peças trazem o CSS num <style> e usam o atributo style.
 */
export function proxy(pedido: NextRequest) {
  const nonce = btoa(crypto.randomUUID()), dev = process.env.NODE_ENV !== "production";
  const politica = [
    "default-src 'self'", `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`, "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "media-src 'self' blob:", "font-src 'self'", `connect-src 'self'${dev ? " ws:" : ""}`, "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
  ].join("; ");
  const headers = new Headers(pedido.headers);
  headers.set("content-security-policy", politica);
  const resposta = NextResponse.next({ request: { headers } });
  resposta.headers.set("content-security-policy", politica);
  return resposta;
}
// A página estática fica de fora: feita na compilação, ela não tem pedido de onde tirar o número.
export const config = { matcher: ["/((?!_next/|estatica|tema\\.js$|favicon\\.ico$).*)"] };
