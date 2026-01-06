import { Accordion, CardDetails, FloatingButton, ItemList, WrapperPage } from '@/components';
import { ModalAddItem } from '@/components/modals';
import { supabase } from '@/settings/supabase';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ListItems() {
  const { id, title } = useLocalSearchParams();

  const [inputs, setInputs] = useState<any[]>([]);
  const [outputs, setOutputs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSumInputs = () => {
    return inputs.reduce((acc, input) => acc + input.value, 0);
  };

  const handleSumOutputs = () => {
    return outputs.reduce((acc, output) => acc + output.value, 0);
  };

  const handleSumBalance = () => {
    return handleSumInputs() - handleSumOutputs();
  };

  async function getItems() {
    setLoading(true);
    const { data, error } = await supabase.from('items').select('*').eq('id_sublist', id);
    if (error) {
      console.error(error);
    } else {
      setInputs(data.filter((item) => item.type === 'INCOME'));
      setOutputs(data.filter((item) => item.type === 'OUTCOME'));
    }
    setLoading(false);
  }

  useEffect(() => {
    getItems();
  }, [id]);

  return (
    <>
      <WrapperPage title={`Itens ${title as string}`} goBack={true}>
        {loading ? (
          <ActivityIndicator
            className="flex-1 items-center justify-center"
            size="large"
            color="#0000ff"
          />
        ) : (
          <>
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
                {inputs.length === 0 ? (
                  <Text className="text-center text-gray-500 my-4">
                    Nenhuma entrada cadastrada.
                  </Text>
                ) : (
                  inputs.map((input) => (
                    <ItemList
                      key={input.id}
                      title={input.name}
                      value={input.value}
                      id={input.id}
                      getItems={getItems}
                    />
                  ))
                )}
              </Accordion>
              <Accordion title="Saídas">
                {outputs.length === 0 ? (
                  <Text className="text-center text-gray-500 my-4">Nenhuma saída cadastrada.</Text>
                ) : (
                  outputs.map((output) => (
                    <ItemList
                      key={output.id}
                      title={output.name}
                      value={output.value}
                      id={output.id}
                      getItems={getItems}
                    />
                  ))
                )}
              </Accordion>
            </ScrollView>
          </>
        )}
        <FloatingButton title="+" onPress={() => setOpen(true)} />
      </WrapperPage>
      <ModalAddItem
        open={open}
        onClose={() => setOpen(false)}
        idSubList={Number(id)}
        getItems={getItems}
      />
    </>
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
