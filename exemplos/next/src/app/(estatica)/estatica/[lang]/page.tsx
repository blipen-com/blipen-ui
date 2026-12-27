import { Button, TextField } from "@blipen-com/ui";
import { TEXTOS } from "@/exemplo/textos";
export default async function Pagina({ params }: { params: Promise<{ lang: string }> }) {
  const x = TEXTOS[(await params).lang];
  return <main className="pagina"><h1 className="text-heading" style={{ margin: 0 }}>{x.estatica}</h1><TextField label={x.projeto} optional /><div><Button>{x.salvar}</Button></div></main>;
}
