import { notFound } from "next/navigation";
import { PREVIAS } from "@/previas";
export default async function Pagina({ params }: { params: Promise<{ nome: string }> }) {
  const Previa = (PREVIAS as Record<string, React.ComponentType>)[(await params).nome];
  if (!Previa) notFound();
  return <div id="previa"><Previa /></div>;
}
