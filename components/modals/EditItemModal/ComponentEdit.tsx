import { Text, TouchableOpacity, View } from 'react-native';

interface ComponentEditProps {
  onClose: () => void;
}

export const ComponentEdit: React.FC<ComponentEditProps> = ({ onClose }) => {
  return (
    <>
      <Text className="text-lg font-semibold mb-4 text-center">Editar valor do item</Text>

      <View>
        <TouchableOpacity className=" bg-gray-200 py-3 rounded-lg" onPress={onClose}>
          <Text className="text-gray-700 text-center font-medium">Cancelar</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
