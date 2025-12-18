import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ButtonListProps {
  title: string;
  onPress: () => void;
}

export const ButtonList = ({ title, onPress }: ButtonListProps) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.button}>
      <View style={styles.container}>
        <View style={styles.icon}>
          <Text>{title.slice(0, 2).toUpperCase()}</Text>
        </View>
        <Text>{title}</Text>
      </View>
      <Feather name="chevron-right" size={20} color="#000000" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    borderRadius: 6,
    height: 60,
    width: 60,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
});
