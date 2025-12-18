import { formatCurrencyBRL } from '@/utils';
import { StyleSheet, Text, View } from 'react-native';

interface CardDetailsProps {
  title: string;
  value: number;
}

export const CardDetails = ({ title, value }: CardDetailsProps) => {
  return (
    <View style={styles.container}>
      <Text>{title}</Text>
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
