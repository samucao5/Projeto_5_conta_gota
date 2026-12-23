// BotaoCopo: botão que registra a quantidade de água escolhida.
// Props:
//   ml: quantidade de água em ml (número)
//   aoAdicionar: função chamada quando a pessoa toca no botão
import { Pressable, StyleSheet, Text } from 'react-native';
import { cantos, cores, espacos } from '../tema';

export default function BotaoCopo({ ml, aoAdicionar }) {
  return (
    <Pressable
      style={estilos.botao}
      onPress={() => aoAdicionar(ml)}
      accessibilityRole="button"
      accessibilityLabel={`Adicionar ${ml} mililitros de água`}
    >
      <Text style={estilos.texto}>+{ml} ml</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: cores.agua,
    borderRadius: cantos.pequeno,
    paddingVertical: espacos.grande,
    paddingHorizontal: espacos.pequeno,
  },
  texto: {
    color: cores.textoNoAzul,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
