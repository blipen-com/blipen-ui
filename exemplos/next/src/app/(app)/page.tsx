// Página do servidor: nenhuma linha daqui vai para o navegador. As peças chegam por import normal, com textos e elementos.
import Link from "next/link";
import { Avatar, AvatarGroup, Badge, Button, Card, CardContent, CardFooter, CardHeader, Checkbox, Dialog, FormField, IconButton, Kbd, ProgressBar, SegmentedControl, Select, Separator, StatCard, Switch, TextField, Tooltip, TrendChart } from "@blipen-com/ui";
import { TrocaIdioma, TrocaTema } from "@/exemplo/Aparencia";
import { aparencia } from "@/exemplo/pedido";
import { Salva } from "@/exemplo/Salva";
import { TEXTOS } from "@/exemplo/textos";

export default async function Pagina() {
  const { tema, idioma } = await aparencia(), x = TEXTOS[idioma];
  return (
    <main className="pagina">
      <div className="linha entre">
        <h1 className="text-heading" style={{ margin: 0 }}>{x.titulo}</h1>
        <div className="linha"><TrocaIdioma idioma={idioma} /><TrocaTema tema={tema} /></div>
      </div>
      <p className="ob-muted" style={{ margin: 0 }}>{x.texto}</p>
      <div className="duas">
        <Card>
          <CardHeader title={x.abrir} description={x.dica} action={<Badge tone="success" dot>OK</Badge>} />
          <CardContent>
            <div style={{ display: "grid", gap: 16 }}>
              <TextField label={x.projeto} prefixIcon="edit" hint={x.dica} optional defaultValue="Blipen" />
              <TextField type="password" label="PIN" defaultValue="1234" />
              <FormField label={x.idioma}><Select options={[{ value: "a", label: x.todos }, { value: "b", label: x.meus }]} /></FormField>
              <Switch label={x.avisos} defaultChecked placement="end" />
              <Checkbox label={x.todos} description={x.dica} />
            </div>
          </CardContent>
          <CardFooter><Salva /></CardFooter>
        </Card>
        <div style={{ display: "grid", gap: 20 }}>
          <StatCard label={x.visitas} value={12840} change={12.5} changeUnit="%" chart={<TrendChart compact label={x.visitas} labels={["1", "2", "3", "4"]} current={[4, 7, 6, 9]} />} />
          <ProgressBar label={x.projeto} value={42} />
          <Separator label={x.equipe} />
          <div className="linha entre">
            <AvatarGroup size={24} max={3}><Avatar name="Marina Costa" /><Avatar name="Rui Prado" /><Avatar name="Ana Lima" /><Avatar name="Caio Reis" /></AvatarGroup>
            <Tooltip content={x.copiar} shortcut="⌘C"><IconButton icon="copy" label={x.copiar} /></Tooltip>
            <Kbd keys={["mod", "enter"]} />
          </div>
          <SegmentedControl aria-label={x.equipe} options={[{ value: "a", label: x.todos, count: 1200 }, { value: "b", label: x.meus }]} />
          <Dialog title={x.abrir} description={x.dica} trigger={<Button variant="secondary" icon="plus">{x.abrir}</Button>}><TextField label={x.projeto} /></Dialog>
        </div>
      </div>
      <div className="linha"><Link href="/pecas">{x.pecas}</Link><Link href={`/estatica/${idioma}`} prefetch={false}>{x.estatica}</Link></div>
    </main>
  );
}
