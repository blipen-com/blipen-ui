import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { AccessibilityInfo } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BlipenUI, Button, Notice, QrCode } from '../../index';
import { desenhaQr } from '../../base/qr';

const { createHash } = require('crypto');
const TELA = { frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const casa = (peca: ReactElement) => (
  <SafeAreaProvider initialMetrics={TELA}>
    <BlipenUI locale="pt-BR" preferencia="light">{peca}</BlipenUI>
  </SafeAreaProvider>
);
const avisos = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
beforeEach(() => avisos.mockClear());

describe('Notice', () => {
  it('perigo é dito na hora, sucesso na vez dele, e os outros só ao chegar neles', async () => {
    await render(casa(<Notice tone="danger">Não deu certo</Notice>));
    await render(casa(<Notice tone="success">E-mail alterado</Notice>));
    await render(casa(<Notice tone="warning">Sai do ar em três dias</Notice>));
    await render(casa(<Notice>Versão antiga</Notice>));
    expect(avisos.mock.calls).toEqual([['Não deu certo', { queue: false }], ['E-mail alterado', { queue: true }]]);
  });

  it('`live` muda o jeito de anunciar, e a frase nova é dita', async () => {
    await render(casa(<Notice live="polite">Salvando</Notice>));
    await screen.rerender(casa(<Notice live="polite">Salvo</Notice>));
    expect(avisos.mock.calls.map(([frase]) => frase)).toEqual(['Salvando', 'Salvo']);
  });

  it('só a frase é o aviso: o botão continua ao alcance', async () => {
    const onClick = jest.fn();
    await render(casa(<Notice tone="danger" note="Nada mudou" action={<Button variant="secondary" onClick={onClick}>Tentar de novo</Button>}>Não deu certo</Notice>));
    expect(screen.getByRole('alert', { name: 'Não deu certo' })).toBeTruthy();
    expect(screen.getByText('Nada mudou')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('no Android, só parte palavras no texto que traz um hífen opcional', async () => {
    await render(casa(<Notice note="Palavra comum">{'Wurde zurück\u00ADgenommen'}</Notice>));
    expect(screen.getByText('Wurde zurück\u00ADgenommen').props.android_hyphenationFrequency).toBe('normal');
    expect(screen.getByText('Palavra comum').props.android_hyphenationFrequency).toBe('none');
    await screen.rerender(casa(<Notice note={'Zurück\u00ADgenommen'}>Frase comum</Notice>));
    expect(screen.getByText('Frase comum').props.android_hyphenationFrequency).toBe('none');
    expect(screen.getByText('Zurück\u00ADgenommen').props.android_hyphenationFrequency).toBe('normal');
  });
});

describe('QrCode', () => {
  it('tem o nome dado, e o conteúdo não aparece em texto nenhum', async () => {
    await render(casa(<QrCode value="exemplo-que-nao-se-mostra" label="Código do convite" />));
    expect(screen.getByLabelText('Código do convite')).toBeTruthy();
    expect(JSON.stringify(screen.toJSON())).not.toContain('exemplo-que');
  });

  // Os mesmos valores do teste da versão React, em testes/pecas.test.mjs.
  it.each([['https://exemplo.com', 25, 'c33050dc1725455d'], ['ação 🔑 日本', 25, 'b403732a5abb6558'], ['x'.repeat(150), 49, '56b7d8cbecf6c299']])('o desenho de "%s" é o do padrão', (texto, lado, soma) => {
    const r = desenhaQr(texto);
    expect([r.lado, createHash('sha256').update(r.d).digest('hex').slice(0, 16)]).toEqual([lado, soma]);
  });
});
