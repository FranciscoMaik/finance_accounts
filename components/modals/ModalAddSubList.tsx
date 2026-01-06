import { supabase } from '@/settings/supabase';
import { showToast } from '@/utils/helpers';
import { useState } from 'react';
import { Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ModalAddListProps {
  open: boolean;
  onClose: () => void;
  idList: number;
  getSubLists: () => void;
}

export const ModalAddSubList: React.FC<ModalAddListProps> = ({
  open,
  onClose,
  idList,
  getSubLists,
}) => {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSave() {
    if (!title.trim()) {
      showToast({ message: 'Por favor, digite um nome para a lista', type: 'error' });
      return;
    }

    setLoading(true);
    handleAddList();
    setLoading(false);
  }

  async function handleAddList() {
    setLoading(true);
    try {
      await supabase.from('sublist_user').insert({
        title: title,
        id_list: idList,
      });
      getSubLists();
      handleClose();
      showToast({ message: 'Lista adicionada com sucesso', type: 'success' });
    } catch {
      showToast({ message: 'Houve um erro ao tentar adicionar a lista', type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    setTitle('');
    onClose();
  }

  return (
    <Modal visible={open} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="bg-white rounded-lg p-6 w-11/12 max-w-md">
          <Text className="text-lg font-semibold mb-4 text-center">Adicionar Nova Lista</Text>
          <TextInput
            className="border border-gray-300 rounded-md p-3 mb-6 w-full text-base"
            placeholder="Nome da lista"
            value={title}
            onChangeText={setTitle}
            autoFocus
            autoCapitalize="sentences"
            maxLength={20}
          />
          <View className="flex-row justify-between mt-2">
            <TouchableOpacity
              className="flex-1 bg-blue-500 py-3 rounded-lg mr-2"
              onPress={handleSave}
              disabled={loading || !title.trim()}
            >
              <Text className="text-white text-center font-medium">
                {loading ? 'Salvando...' : 'Salvar'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-gray-200 py-3 rounded-lg ml-2"
              onPress={handleClose}
              disabled={loading}
            >
              <Text className="text-gray-700 text-center font-medium">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
