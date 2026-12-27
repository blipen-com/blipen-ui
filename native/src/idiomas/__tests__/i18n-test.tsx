import { act, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { addMessages, formatNumber, getLocales, isRtl, LocaleRoot, matchLocale, setLocale, t, useTextos } from '../i18n';
import { mensagens, reserva } from '../textos';

const IDIOMAS = ['pt-BR', 'en', 'es', 'fr', 'de', 'it'];

it('vem com os seis idiomas, e todos têm as mesmas chaves', () => {
  expect([...getLocales()].sort()).toEqual([...IDIOMAS].sort());
  const chaves = Object.keys(mensagens[reserva]!).sort();
  for (const idioma of IDIOMAS) expect([idioma, Object.keys(mensagens[idioma]!).sort()]).toEqual([idioma, chaves]);
});

it.each([
  ['pt', 'pt-BR'], ['es-MX', 'es'], ['en_GB', 'en'], ['ja', null], ['', null],
])('matchLocale(%s) é %s', (tag, fim) => expect(matchLocale(tag)).toBe(fim));

it('zero é singular em português e em francês, e plural nas outras', () => {
  const formas = Object.fromEntries(IDIOMAS.map((idioma) => {
    setLocale(idioma);
    return [idioma, t('aui.otp.digits', { count: 0 }) === t('aui.otp.digits', { count: 1 }).replace('1', '0')];
  }));
  expect(formas).toEqual({ 'pt-BR': true, fr: true, en: false, es: false, de: false, it: false });
});

it('sem Intl.PluralRules, como no aparelho, a conta é a mesma', () => {
  const guardada = Intl.PluralRules;
  const conta = () => IDIOMAS.flatMap((idioma) => {
    setLocale(idioma);
    return [0, 1, 2, 24].map((count) => t('aui.otp.digits', { count }));
  });
  const com = conta();
  try {
    Object.defineProperty(Intl, 'PluralRules', { value: undefined, configurable: true });
    expect(conta()).toEqual(com);
  } finally {
    Object.defineProperty(Intl, 'PluralRules', { value: guardada, configurable: true });
  }
});

it('os números seguem o idioma', () => {
  setLocale('pt-BR');
  expect(formatNumber(12345)).toBe('12.345');
  setLocale('en');
  expect(formatNumber(12345)).toBe('12,345');
});

it('o app acrescenta textos e idiomas, e a tela aberta é refeita', async () => {
  const Tela = () => <Text>{useTextos().t('app.ola', { nome: 'Marina' })}</Text>;
  await render(<LocaleRoot locale="pt-BR"><Tela /></LocaleRoot>);
  // Sem o texto, aparece a chave: o esquecimento é visível.
  expect(screen.getByText('app.ola')).toBeTruthy();
  await act(async () => addMessages('pt-BR', { 'app.ola': 'Olá, {nome}' }));
  expect(screen.getByText('Olá, Marina')).toBeTruthy();
  addMessages('ar', { 'app.ola': 'مرحبا {nome}' });
  expect(matchLocale('ar-EG')).toBe('ar');
  expect([isRtl('ar'), isRtl('pt-BR')]).toEqual([true, false]);
});
