"use client";
import { useState } from "react";
import { Button, t } from "@blipen-com/ui";

/** O que tem função fica num componente do cliente. */
export function Salva() {
  const [vezes, setVezes] = useState(0);
  return <div className="linha"><Button icon="check" onClick={() => setVezes(vezes + 1)}>{t("exemplo.salvar")}</Button>{vezes > 0 && <span className="ob-muted">{t("exemplo.salvos", { count: vezes })}</span>}</div>;
}
