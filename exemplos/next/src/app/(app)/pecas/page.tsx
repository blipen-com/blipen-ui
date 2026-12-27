import { NavItem } from "@blipen-com/ui/pecas/NavItem.mjs";
import { ALTURAS } from "@/previas/alturas";
export default function Pagina() {
  return <main className="pagina"><nav className="duas" aria-label="Peças">{Object.keys(ALTURAS).map((n) => <NavItem key={n} href={"/pecas/" + n} label={n} />)}</nav></main>;
}
