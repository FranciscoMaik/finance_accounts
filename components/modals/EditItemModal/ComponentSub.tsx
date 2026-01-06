import { Text, TouchableOpacity, View } from 'react-native';

interface ComponentSubProps {
  onClose: () => void;
}

export const ComponentSub: React.FC<ComponentSubProps> = ({ onClose }) => {
  return (
    <>
      <Text className="text-lg font-semibold mb-4 text-center">Subtrair valor do item</Text>

      <View>
        <TouchableOpacity className=" bg-gray-200 py-3 rounded-lg" onPress={onClose}>
          <Text className="text-gray-700 text-center font-medium">Cancelar</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
