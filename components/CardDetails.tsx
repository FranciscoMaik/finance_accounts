import { formatCurrencyBRL } from '@/utils';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

interface CardDetailsProps {
  title: string;
  value: number;
}

const SIZE_ICON = 20;

const Icon = ({ title }: { title: string }) => {
  switch (title) {
    case 'Entradas':
      return (
        <View className="flex-row items-center gap-1">
          <Feather name="arrow-up" size={SIZE_ICON} color="green" />
          <Text className="text-sm font-semibold">Entradas</Text>
        </View>
      );
    case 'Saídas':
      return (
        <View className="flex-row items-center gap-1">
          <Feather name="arrow-down" size={SIZE_ICON} color="red" />
          <Text className="text-sm font-semibold">Saídas</Text>
        </View>
      );
    case 'Saldo':
      return (
        <View className="flex-row items-center gap-1">
          <Feather name="arrow-up" size={SIZE_ICON} color="green" />
          <Text className="text-sm font-semibold">Saldo</Text>
        </View>
      );
    case 'Dívida':
      return (
        <View className="flex-row items-center gap-1">
          <Feather name="arrow-down" size={SIZE_ICON} color="red" />
          <Text className="text-sm font-semibold">Dívida</Text>
        </View>
      );
  }
};

export const CardDetails = ({ title, value }: CardDetailsProps) => {
  return (
    <View style={styles.container}>
      <Icon title={title} />

      <Text>{formatCurrencyBRL(value)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    flex: 1,
    height: 100,
    justifyContent: 'space-between',
  },
});
