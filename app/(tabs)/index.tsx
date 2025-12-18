import { ButtonList, FloatingButton, WrapperPage } from '@/components';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

const data = [
  {
    id: 1,
    title: 'List 1',
    onPress: () => {},
  },
  {
    id: 2,
    title: 'List 2',
    onPress: () => {},
  },
  {
    id: 3,
    title: 'List 3',
    onPress: () => {},
  },
  {
    id: 4,
    title: 'List 4',
    onPress: () => {},
  },
];

export default function HomeScreen() {
  const router = useRouter();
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
            onPress={() => router.push(`/detailsList?id=${item.id}`)}
          />
        )}
      />
      <FloatingButton title="+" onPress={() => {}} />
    </WrapperPage>
  );
}

const styles = StyleSheet.create({
  separator: {
    height: 12,
  },
});
