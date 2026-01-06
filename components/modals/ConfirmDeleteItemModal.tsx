import { Modal, Text, TouchableOpacity, View } from 'react-native';

interface ConfirmDeleteItemModalProps {
  open: boolean;
  onClose: () => void;
  onConfirmeDelete: () => void;
}

export const ConfirmDeleteItemModal: React.FC<ConfirmDeleteItemModalProps> = ({
  open,
  onClose,
  onConfirmeDelete,
}) => {
  return (
    <Modal visible={open} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="bg-white rounded-lg p-6 w-11/12 max-w-md">
          <Text className="text-lg font-semibold mb-4 text-center">
            Confimar a exclusão do item?
          </Text>
          <View className="flex-row justify-between mt-2">
            <TouchableOpacity
              className="flex-1 bg-blue-500 py-3 rounded-lg mr-2"
              onPress={onConfirmeDelete}
            >
              <Text className="text-white text-center font-medium">Sim</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-200 py-3 rounded-lg ml-2" onPress={onClose}>
              <Text className="text-gray-700 text-center font-medium">Não</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
