// Gota: aplicativo para acompanhar o consumo de água durante o dia.
// Etapas E29, E30 e E31 concluídas.
import { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

import Tela from './src/components/Tela';
import Linha from './src/components/Linha';
import BotaoCopo from './src/components/BotaoCopo';
import ProgressoMeta from './src/components/ProgressoMeta';
import ItemRegistro from './src/components/ItemRegistro';
import ListaVazia from './src/components/ListaVazia';
import { horaAgora } from './src/hora';
import { cores, espacos } from './src/tema';

const META_DIARIA = 2000;

export default function App() {
  const [registros, setRegistros] = useState([]);

  function adicionarCopo(ml) {
    const novoRegistro = {
      id: Date.now(),
      ml: ml,
      hora: horaAgora(),
    };
    // O registro novo aparece no início da lista.
    setRegistros([novoRegistro, ...registros]);
  }

  function removerRegistro(id) {
    // Mantém todos os registros, exceto aquele que foi selecionado.
    setRegistros(registros.filter((registro) => registro.id !== id));
  }

  const total = registros.reduce((soma, registro) => soma + registro.ml, 0);

  return (
    <Tela>
      <View style={estilos.topo}>
        <Image source={require('./assets/gota.png')} style={estilos.gota} />
        <View style={estilos.textosTopo}>
          <Text style={estilos.titulo}>Gota</Text>
          <Text style={estilos.saudacao}>Olá, Samuel! Bora beber água hoje?</Text>
        </View>
      </View>

      <ProgressoMeta total={total} meta={META_DIARIA} />

      <Linha>
        <BotaoCopo ml={200} aoAdicionar={adicionarCopo} />
        <BotaoCopo ml={300} aoAdicionar={adicionarCopo} />
        <BotaoCopo ml={500} aoAdicionar={adicionarCopo} />
      </Linha>

      <Text style={estilos.secao}>Registros de hoje</Text>

      <FlatList
        style={estilos.lista}
        data={registros}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ItemRegistro
            ml={item.ml}
            hora={item.hora}
            aoRemover={() => removerRegistro(item.id)}
          />
        )}
        ListEmptyComponent={<ListaVazia texto="Nenhum copo registrado hoje" />}
        contentContainerStyle={registros.length === 0 ? estilos.listaVazia : undefined}
      />
    </Tela>
  );
}

const estilos = StyleSheet.create({
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacos.medio,
  },
  gota: {
    width: 48,
    height: 48,
  },
  textosTopo: {
    flex: 1,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: cores.titulo,
  },
  saudacao: {
    fontSize: 16,
    color: cores.textoFraco,
  },
  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.texto,
  },
  lista: {
    flex: 1,
  },
  listaVazia: {
    flexGrow: 1,
  },
});
