# Gota

Aplicativo mobile para acompanhar o consumo de água ao longo do dia. A pessoa pode adicionar copos de 200 ml, 300 ml ou 500 ml, acompanhar o total em relação à meta diária de 2000 ml e remover registros individualmente.

## Como rodar

1. Instale o Node.js 22.13 ou mais recente.
2. Abra a pasta do projeto no VS Code.
3. No terminal, execute:

   ```bash
   npm install
   npx expo start
   ```

4. Abra o Expo Go no celular e leia o QR code. O celular e o computador devem estar na mesma rede Wi-Fi. Se necessário, use `npx expo start --tunnel`.

## Funcionalidades

- Saudação e meta diária de 2000 ml.
- Botões de +200 ml, +300 ml e +500 ml.
- Cada copo gera um registro com quantidade e horário.
- O registro mais recente aparece primeiro.
- Barra de progresso e indicação de quanto falta para a meta.
- Mensagem quando a lista está vazia.
- Remoção individual de cada registro.
- Os registros ficam na memória do app e são reiniciados ao recarregar, conforme o enunciado.

## Prints do aplicativo

Depois de executar o app no celular, salve dois prints reais nesta pasta `docs/`:

- `vazio.png`: tela inicial com 0 ml e lista vazia.
- `com-registros.png`: tela com copos adicionados e registros visíveis.

Quando salvar as imagens, elas aparecerão abaixo:

![Gota com a lista vazia](docs/vazio.png)

![Gota com registros](docs/com-registros.png)

## Feito por

Samuel Felipe

## Tecnologias

React Native, Expo, JavaScript e StyleSheet.

## Estrutura principal

- `App.js`: tela principal, estado, total, adição e remoção dos registros.
- `src/components/BotaoCopo.js`: componente criado para os botões de copos.
- `src/components/`: componentes fornecidos no kit.
- `src/hora.js`: função que retorna o horário atual.
- `src/tema.js`: cores, espaços e cantos do aplicativo.
