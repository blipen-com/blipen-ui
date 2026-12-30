import { useRef, useState } from 'react';
import { View } from 'react-native';

import { Acoes as Linhas, Badge, BlipenMark, Button, Dial, Icon, IconButton, iconNames, ItemMark, NavItem, Avatar, Separator, Spinner, EmptyState, LoadMore, Notice, ProgressBar, QrCode, Texto } from '../src/blipen-ui';
import { Quadro } from './Quadro';

/** Dois ícones de um ponto só: um some no tema escuro, o outro no claro. */
const PRETO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==';
const BRANCO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGP4DwABAQEAsTj2FAAAAABJRU5ErkJggg==';

export function Acoes() {
  const [preso, setPreso] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [leitura, setLeitura] = useState<'idle' | 'reading' | 'done'>('idle');
  const espera = () => {
    setOcupado(true);
    setTimeout(() => setOcupado(false), 2000);
  };
  const le = () => {
    if (leitura !== 'idle') return setLeitura('idle');
    setLeitura('reading');
    setTimeout(() => setLeitura('done'), 1800);
  };
  return (
    <>
      <Quadro nome="Button" lado>
        <Button onClick={espera} loading={ocupado}>Salvar</Button>
        <Button variant="secondary" icon="plus">Novo item</Button>
        <Button variant="ghost">Cancelar</Button>
        <Button variant="destructive" icon="trash">Apagar</Button>
        <Button size="sm">Pequeno</Button>
        <Button size="lg" iconRight="arrow-right">Grande</Button>
        <Button disabled>Desligado</Button>
        <Button variant="secondary" loading>Enviando</Button>
        <Button variant="secondary" icon="blipen">Blipen</Button>
      </Quadro>
      <Quadro nome="IconButton" lado>
        <IconButton icon="x" label="Fechar" />
        <IconButton icon="plus" label="Novo" variant="secondary" />
        <IconButton icon="check" label="Confirmar" variant="primary" />
        <IconButton icon="star" label="Favorito" variant="secondary" pressed={preso} onClick={() => setPreso(!preso)} />
        <IconButton icon="search" label="Buscar" size="sm" variant="secondary" />
        <IconButton icon="trash" label="Apagar" variant="secondary" disabled />
      </Quadro>
      <Quadro nome="Badge" lado>
        <Badge>Rascunho</Badge>
        <Badge tone="purple">Novo</Badge>
        <Badge tone="success" dot>Ativo</Badge>
        <Badge tone="warning" dot live>Ao vivo</Badge>
        <Badge tone="danger" icon="x">Falhou</Badge>
        <Badge tone="info" size="sm">Beta</Badge>
        <Badge tone="danger" count={128} />
      </Quadro>
      <Quadro nome="Avatar" lado>
        <Avatar name="Marina Costa" size={20} />
        <Avatar name="Marina Costa" size={24} />
        <Avatar name="Marina Costa" status="online" />
        <Avatar name="Rui Prado" size={40} status="away" />
        <Avatar name="Ana" size={40} status="busy" />
        <Avatar kind="agent" seed="blip" size={40} />
        <Avatar kind="agent" seed="atlas" size={40} working />
      </Quadro>
      <Quadro nome="ItemMark, BlipenMark e Spinner" lado>
        <ItemMark initial="B" size="sm" />
        <ItemMark initial="B" />
        <ItemMark icon="key" size="lg" />
        <ItemMark icon="key" color="accent" />
        <ItemMark src={PRETO} srcTone="dark" />
        <ItemMark src={BRANCO} srcTone="light" />
        <BlipenMark size={28} />
        <Spinner label="Carregando" />
        <Spinner size={28} />
      </Quadro>
      <Quadro nome="NavItem">
        <Linhas>
          <NavItem icon="note" label="Todos os arquivos" count={1284} current />
          <NavItem icon="star" label="Favoritos" count={12} />
          <NavItem icon="settings" label="Fechar depois de" count="15 minutos sem usar" />
          <NavItem icon="trash">Lixeira</NavItem>
        </Linhas>
      </Quadro>
      <Quadro nome="Separator">
        <Separator />
        <Separator label="ou" />
      </Quadro>
      <Quadro nome="ProgressBar">
        <ProgressBar value={42} label="Enviando fotos" />
        <ProgressBar value={3} max={8} label="Etapas" valueText="3 de 8" hint="Faltam cinco" />
        <ProgressBar label="Preparando" />
      </Quadro>
      <Quadro nome="Dial" lado>
        <Dial value={72} caption="de 100" label="Pontuação" />
        <Dial state={leitura} label="Ler" icon="search" onClick={le} />
      </Quadro>
      <Quadro nome="Notice">
        <Notice icon="history">Você está vendo a versão de 12 de março. A atual continua guardada.</Notice>
        <Notice tone="success">E-mail alterado. Use o novo da próxima vez que entrar.</Notice>
        <Notice tone="warning" action={<Button variant="secondary">Baixar uma cópia</Button>} note="A cópia leva menos de um minuto.">O arquivo sai do ar em três dias.</Notice>
        <Notice tone="danger" action={<Button variant="secondary">Tentar de novo</Button>}>Não deu para enviar. Confira a conexão e tente de novo.</Notice>
      </Quadro>
      <Quadro nome="LoadMore">
        <Partes total={8} />
        <Partes total={8} comConta={false} />
        <Partes total={8} falhas={1} />
        <Partes total={3} />
      </Quadro>
      <Quadro nome="QrCode">
        <QrCode value="https://exemplo.com/convite/AB12-CD34" label="Código do convite" />
      </Quadro>
      <Quadro nome="EmptyState">
        <EmptyState title="Nenhum arquivo ainda" text="O que você enviar aparece aqui." action={<Button size="sm" icon="plus">Enviar arquivo</Button>} />
      </Quadro>
      <Quadro nome={`Icon (${iconNames.length})`} lado>
        {iconNames.map((nome) => <Icon key={nome} name={nome} size={20} color="ink" />)}
      </Quadro>
    </>
  );
}

/** Uma lista de mentira, de três em três. As primeiras `falhas` buscas não dão certo. */
function Partes({ total, comConta = true, falhas = 0 }: { total: number; comConta?: boolean; falhas?: number }) {
  const [n, setN] = useState(3);
  const faltam = useRef(falhas);
  const busca = async () => {
    await new Promise((ok) => setTimeout(ok, 1500));
    if (faltam.current > 0) {
      faltam.current -= 1;
      throw new Error('sem conexão');
    }
    setN((x) => Math.min(total, x + 3));
  };
  return (
    <View style={{ gap: 16 }}>
      <Texto medidas={{ fontSize: 14, lineHeight: 24 }}>{Array.from({ length: n }, (_, i) => `Arquivo ${i + 1}`).join('\n')}</Texto>
      <LoadMore count={n} total={comConta ? total : undefined} hasMore={n < total} onMore={busca} />
    </View>
  );
}
