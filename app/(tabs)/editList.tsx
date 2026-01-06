import { WrapperPage } from '@/components';
import { supabase } from '@/settings/supabase';
import { useSubListStore } from '@/store';
import { showToast } from '@/utils/helpers';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function EditList() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { updateSubList, deleteSubList, subList } = useSubListStore();

  const subListItem = subList.find((subList) => subList.id === Number(id));

  const [titleList, setTitleList] = useState(subListItem?.title || '');
  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(subListItem?.is_show || true);

  function handleCancel() {
    Alert.alert('Cancelar', 'Tem certeza que deseja cancelar?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Confirmar',
        onPress: () => {
          router.back();
        },
      },
    ]);
  }

  async function handleSave() {
    setLoading(true);
    if (!titleList.trim()) {
      showToast({ message: 'Por favor, digite um nome para a lista', type: 'error' });
      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from('sublist_user')
      .update({ title: titleList, is_show: isActive })
      .eq('id', id);
    if (error) {
      showToast({ message: 'Houve um erro ao tentar atualizar a lista', type: 'error' });
      setLoading(false);
    } else {
      updateSubList(Number(id), titleList, isActive);
      showToast({ message: 'Lista atualizada com sucesso', type: 'success' });
      router.back();
      setLoading(false);
    }
  }

  async function handleConfirmDelete() {
    setLoading(true);

    // Primeiro, deleta todos os itens relacionados à sublista
    const { error: itemsError } = await supabase.from('items').delete().eq('id_sublist', id);
    if (itemsError) {
      showToast({ message: 'Houve um erro ao tentar excluir os itens da lista', type: 'error' });
      setLoading(false);
      return;
    }

    // Depois, deleta a sublista
    const { error } = await supabase.from('sublist_user').delete().eq('id', id);
    if (error) {
      showToast({ message: 'Houve um erro ao tentar excluir a lista', type: 'error' });
    } else {
      showToast({ message: 'Lista excluída com sucesso', type: 'success' });
      deleteSubList(Number(id));
      router.back();
    }
    setLoading(false);
  }

  function handleDelete() {
    Alert.alert('Excluir', 'Tem certeza que deseja excluir a lista?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Confirmar',
        onPress: () => {
          handleConfirmDelete();
        },
      },
    ]);
  }

  return (
    <WrapperPage title="Editar Lista" goBack={false}>
      <View className="flex-1">
        <View>
          <Text className="text-lg font-semibold mb-2">Título da lista</Text>
          <TextInput
            placeholder="Título da lista"
            value={titleList}
            onChangeText={(text) => setTitleList(text)}
            className="border border-gray-300 rounded-md p-3 mb-6 w-full text-base"
          />
        </View>

        <View className="gap-2 flex-row items-center justify-between">
          <Text className="text-lg font-semibold">Lista ativa</Text>
          <Switch value={isActive} onValueChange={(value) => setIsActive(Boolean(value))} />
        </View>
      </View>

      <View className="justify-around">
        <TouchableOpacity
          className="bg-blue-500 py-3 rounded-lg w-full mb-4 items-center justify-center"
          onPress={handleSave}
          disabled={loading}
        >
          <Text className="text-white text-center font-medium">Salvar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-gray-200 py-3 rounded-lg w-full mb-4 items-center justify-center"
          onPress={handleCancel}
          disabled={loading}
        >
          <Text className="text-gray-700 text-center font-medium">Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-red-500 py-3 rounded-lg w-full mb-4 items-center justify-center"
          onPress={handleDelete}
          disabled={loading}
        >
          <Text className="text-white text-center font-medium">Excluir</Text>
        </TouchableOpacity>
      </View>
    </WrapperPage>
  );
}
