import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { pecas } from '../base/pecas';
import { Desenho, type Desenhavel } from './Desenho';
import { Relevo, type Quanto } from './Relevo';
import { Texto } from './Texto';

const P = pecas.Apps.linhao;

/** A linha solta das peças de app: o desenho, o nome e uma linha menor. Vai dentro de um `Toque`. */
export function Linhao({ marca, icon, title, detail, apertada, fim }: { /** No lugar de `icon`, um desenho com a cor dele. */ marca?: ReactNode; icon?: Desenhavel; title: string; detail?: string; apertada: Quanto; fim?: ReactNode }) {
  const desenho = marca ?? (icon ? <Desenho nome={icon} size={P.icone} color="muted" /> : null);
  return (
    <>
      <Relevo sombra="raisedSm" outra="insetSm" quanto={apertada} raio={P.raio} style={StyleSheet.absoluteFill} />
      <View style={[estilos.dentro, !desenho && estilos.semMarca]}>
        {desenho ? <View style={estilos.marca}>{desenho}</View> : null}
        <View style={estilos.texto}>
          <Texto medidas={P.nome}>{title}</Texto>
          {detail ? (
            <Texto medidas={P.detalhe} cor="muted">
              {detail}
            </Texto>
          ) : null}
        </View>
        {fim}
      </View>
    </>
  );
}

const estilos = StyleSheet.create({
  dentro: { flexDirection: 'row', alignItems: 'center', gap: P.vao, minHeight: P.altura, paddingTop: P.cima, paddingEnd: P.fim, paddingBottom: P.baixo, paddingStart: P.inicio },
  semMarca: { paddingStart: P.semMarca },
  marca: { width: P.marca, height: P.marca, alignItems: 'center', justifyContent: 'center' },
  texto: { flex: 1, minWidth: 0, gap: P.vaoDoTexto },
});
