import { I18nManager, StyleSheet, View } from 'react-native';

import { pecas } from '../base/pecas';
import { useTextos } from '../idiomas/i18n';
import { Spinner } from '../pecas/Spinner';
import { IconeQueTroca } from './IconeQueTroca';
import { Relevo } from './Relevo';
import { Toque } from './Toque';

const P = pecas.Conversation.envia;

type Props = {
  /** O que o botão diz quando envia. */
  rotulo: string;
  /** O campo está vazio: aí o botão dita, se o app souber ouvir. */
  vazio: boolean;
  /** Não há o que enviar agora. */
  parado: boolean;
  espera: boolean;
  disabled: boolean;
  onDictate?: () => void;
  dictating?: boolean;
  onEnvia: () => void;
};

/** O botão redondo do fim do campo. Com texto, envia; vazio, dita; ditando, para. */
export function Envia({ rotulo, vazio, parado, espera, disabled, onDictate, dictating = false, onEnvia }: Props) {
  const { t } = useTextos();
  const dita = !!onDictate && !espera && (dictating || vazio);
  const preso = dita ? disabled : parado;
  return (
    <Toque
      aperta={P.aperta}
      raio={P.tamanho / 2}
      disabled={preso}
      accessibilityLabel={dita ? t(dictating ? 'aui.dictate.stop' : 'aui.dictate') : rotulo}
      accessibilityState={{ disabled: preso, busy: espera }}
      onPress={dita ? onDictate : onEnvia}
      style={estilos.botao}
    >
      {(apertada) => (
        <>
          <Relevo sombra="raisedSm" outra="insetSm" quanto={apertada} raio={P.tamanho / 2} style={StyleSheet.absoluteFill} />
          {espera ? (
            <Spinner />
          ) : (
            <View style={!dita && I18nManager.isRTL && estilos.espelhado}>
              <IconeQueTroca name={dita ? (dictating ? 'square' : 'mic') : 'arrow-right'} size={P.icone} color={preso ? 'muted' : 'primary'} />
            </View>
          )}
        </>
      )}
    </Toque>
  );
}

const estilos = StyleSheet.create({
  botao: { width: P.tamanho, height: P.tamanho, alignItems: 'center', justifyContent: 'center' },
  espelhado: { transform: [{ scaleX: -1 }] },
});
