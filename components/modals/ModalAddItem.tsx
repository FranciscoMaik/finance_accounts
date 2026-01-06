import { supabase } from '@/settings/supabase';
import { useState } from 'react';
import { Alert, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

interface ModalAddListProps {
  open: boolean;
  onClose: () => void;
  idSubList: number;
  getItems: () => void;
}

export const ModalAddItem: React.FC<ModalAddListProps> = ({
  open,
  onClose,
  idSubList,
  getItems,
}) => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState<number>(0);
  const [valueDisplay, setValueDisplay] = useState('');
  const [type, setType] = useState<'INCOME' | 'OUTCOME'>('INCOME');
  const [loading, setLoading] = useState(false);

  function handleValueChange(text: string) {
    // Remove tudo que não é número
    const numbers = text.replace(/\D/g, '');
    if (numbers === '') {
      setValueDisplay('');
      setValue(0);
      return;
    }

    // Converte para número e divide por 100 para ter centavos
    const numericValue = Number(numbers) / 100;

    // Formata como moeda brasileira
    const formatted = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
    }).format(numericValue);

    setValueDisplay(formatted);
    setValue(numericValue);
  }

  async function handleSave() {
    if (!title.trim()) {
      Alert.alert('Erro', 'Por favor, digite um nome para o item');
      return;
    }

    if (value === 0) {
      Alert.alert('Erro', 'Por favor, digite um valor para o item');
      return;
    }

    if (!type) {
      Alert.alert('Erro', 'Por favor, selecione um tipo para o item');
      return;
    }

    setLoading(true);
    await handleAddList();
    setLoading(false);
  }

  async function handleAddList() {
    const { error } = await supabase.from('items').insert({
      name: title,
      id_sublist: idSubList,
      value: value,
      type: type,
    });
    if (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível adicionar o item');
    } else {
      setTitle('');
      setValue(0);
      setValueDisplay('');
      getItems();
      handleClose();
    }
  }

  function handleClose() {
    setTitle('');
    setValue(0);
    setValueDisplay('');
    onClose();
  }

  return (
    <Modal visible={open} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="bg-white rounded-lg p-6 w-11/12 max-w-md">
          <Text className="text-lg font-semibold mb-4 text-center">Adicionar Novo Item</Text>
          <TextInput
            className="border border-gray-300 rounded-md p-3 mb-4 w-full text-base"
            placeholder="Nome do item"
            value={title}
            onChangeText={setTitle}
            autoFocus
            autoCapitalize="sentences"
            maxLength={50}
          />
          <TextInput
            className="border border-gray-300 rounded-md p-3 mb-4 w-full text-base"
            placeholder="R$ 0,00"
            value={valueDisplay}
            onChangeText={handleValueChange}
            keyboardType="numeric"
          />
          <Dropdown
            data={[
              { label: 'Entrada', value: 'INCOME' },
              { label: 'Saída', value: 'OUTCOME' },
            ]}
            labelField="label"
            valueField="value"
            value={type}
            onChange={(item) => setType(item.value)}
            style={{
              borderWidth: 1,
              borderColor: '#d1d5db',
              borderRadius: 6,
              padding: 12,
              marginBottom: 16,
            }}
            placeholderStyle={{ color: '#9ca3af' }}
            selectedTextStyle={{ color: '#000' }}
            containerStyle={{ borderRadius: 6 }}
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
