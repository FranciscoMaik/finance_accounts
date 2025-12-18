import { Accordion, CardDetails, ItemList, WrapperPage } from '@/components';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

const inputs = [
  {
    id: 1,
    title: 'Item 1',
    value: 10,
  },
  {
    id: 2,
    title: 'Item 2',
    value: 10,
  },
  {
    id: 3,
    title: 'Item 3',
    value: 10,
  },
];

const outputs = [
  {
    id: 1,
    title: 'Item 1',
    value: 10,
  },
];

export default function ListItems() {
  const { id } = useLocalSearchParams();
  console.log(id);

  const handleSumInputs = () => {
    return inputs.reduce((acc, input) => acc + input.value, 0);
  };

  const handleSumOutputs = () => {
    return outputs.reduce((acc, output) => acc + output.value, 0);
  };

  const handleSumBalance = () => {
    return handleSumInputs() - handleSumOutputs();
  };

  return (
    <WrapperPage>
      <View style={[styles.cardDetailsContainer, { flexWrap: 'wrap' }]}>
        <CardDetails title="Entradas" value={handleSumInputs()} />
        <CardDetails title="Saídas" value={handleSumOutputs()} />
        <CardDetails
          title={handleSumBalance() > 0 ? 'Saldo' : 'Dívida'}
          value={handleSumBalance()}
        />
      </View>
      <ScrollView style={styles.scrollView}>
        <Accordion title="Entradas">
          {inputs.map((input) => (
            <ItemList key={input.id} title={input.title} value={input.value} />
          ))}
        </Accordion>
        <Accordion title="Saídas">
          {outputs.map((output) => (
            <ItemList key={output.id} title={output.title} value={output.value} />
          ))}
        </Accordion>
      </ScrollView>
    </WrapperPage>
  );
}

const styles = StyleSheet.create({
  cardDetailsContainer: {
    gap: 8,
    flexDirection: 'row',
  },
  scrollView: {
    flex: 1,
    marginTop: 16,
  },
});
