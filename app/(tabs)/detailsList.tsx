import { ButtonList, WrapperPage } from '@/components';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

const data = [
  {
    id: 1,
    title: 'Janeiro',
    onPress: () => {},
  },
  {
    id: 2,
    title: 'Fevereiro',
    onPress: () => {},
  },
  {
    id: 3,
    title: 'Março',
    onPress: () => {},
  },
  {
    id: 4,
    title: 'Abril',
    onPress: () => {},
  },
  {
    id: 5,
    title: 'Maio',
    onPress: () => {},
  },
  {
    id: 6,
    title: 'Junho',
    onPress: () => {},
  },
];
export default function DetailsList() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  console.log(id);
  return (
    <WrapperPage>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <ButtonList
            key={item.id}
            title={item.title}
            onPress={() => router.push(`/listItems?id=${item.id}`)}
          />
        )}
      />
    </WrapperPage>
  );
}

const styles = StyleSheet.create({
  separator: {
    height: 12,
  },
});
