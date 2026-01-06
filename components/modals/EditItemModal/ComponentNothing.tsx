import { Feather, MaterialIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import type { TypeOptions } from './typeOptions';

interface ComponentNothingProps {
  handleChangeOption: (option: TypeOptions) => void;
  onClose: () => void;
}

export const ComponentNothing: React.FC<ComponentNothingProps> = ({
  handleChangeOption,
  onClose,
}) => {
  return (
    <>
      <Text className="text-lg font-semibold mb-4 text-center">O que você deseja fazer?</Text>

      <View className="justify-between mt-2 gap-2">
        <TouchableOpacity
          className="py-3 rounded-lg flex-row items-center justify-center"
          style={{ backgroundColor: '#3b82f6' }}
          onPress={() => handleChangeOption('add')}
        >
          <MaterialIcons
            name="add-circle-outline"
            size={20}
            color="#fff"
            style={{ marginRight: 10 }}
          />
          <Text className="text-white text-center font-medium">Adicionar valor</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="py-3 rounded-lg flex-row items-center justify-center"
          style={{ backgroundColor: '#22c55e' }}
          onPress={() => handleChangeOption('edit')}
        >
          <Feather name="edit-2" size={20} color="#fff" style={{ marginRight: 10 }} />
          <Text className="text-white text-center font-medium">Editar valor</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="py-3 rounded-lg flex-row items-center justify-center"
          style={{ backgroundColor: '#ef4444' }}
          onPress={() => handleChangeOption('sub')}
        >
          <MaterialIcons
            name="remove-circle-outline"
            size={20}
            color="#fff"
            style={{ marginRight: 10 }}
          />
          <Text className="text-white text-center font-medium">Subtrair valor</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-gray-200 py-3 rounded-lg flex-row items-center justify-center"
          onPress={onClose}
        >
          <Feather name="x-circle" size={20} color="#374151" style={{ marginRight: 10 }} />
          <Text className="text-gray-700 text-center font-medium">Cancelar</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
