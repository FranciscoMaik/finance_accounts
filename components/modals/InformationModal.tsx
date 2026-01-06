import { Modal, Text, TouchableOpacity, View } from 'react-native';

interface InformationModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const InformationModal: React.FC<InformationModalProps> = ({ open, onClose, children }) => {
  return (
    <Modal visible={open} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="bg-white rounded-lg p-6 w-11/12 max-w-md">
          <Text className="text-lg font-semibold mb-4 text-center">Informação</Text>
          {children}
          <View className="flex-row justify-end mt-10">
            <TouchableOpacity className="flex-1 bg-gray-200 py-3 rounded-lg ml-2" onPress={onClose}>
              <Text className="text-gray-700 text-center font-medium">Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
