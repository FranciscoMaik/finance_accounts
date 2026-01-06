import { supabase } from '@/settings/supabase';
import { formatCurrencyBRL } from '@/utils';
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ConfirmDeleteItemModal, EditItemModal } from './modals';

interface ItemListProps {
  title: string;
  value: number;
  id: number;
  getItems: () => void;
}

export const ItemList = ({ title, value, id, getItems }: ItemListProps) => {
  const [valueItem, setValueItem] = useState<number>(value);
  const [openConfirmDeleteItem, setOpenConfirmDeleteItem] = useState(false);
  const [openEditItem, setOpenEditItem] = useState(false);

  const handleEdit = () => {
    setOpenEditItem(true);
  };

  const handleDelete = () => {
    setOpenConfirmDeleteItem(true);
  };

  async function handleDeleteItem() {
    const { error } = await supabase.from('items').delete().eq('id', id);
    if (error) {
      console.error(error);
    } else {
      getItems();
    }
  }

  return (
    <>
      <View className="flex-row items-center justify-between mb-4 border-b border-gray-200 pb-4">
        <View>
          <Text className="text-lg font-semibold">{title}</Text>
          <Text className="text-md text-gray-500">{formatCurrencyBRL(valueItem)}</Text>
        </View>
        <View className="flex-row gap-8">
          <TouchableOpacity onPress={handleEdit}>
            <Feather name="edit-2" size={20} color="#0000ff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete}>
            <Feather name="trash-2" size={20} color="#ff0000" />
          </TouchableOpacity>
        </View>
      </View>
      <ConfirmDeleteItemModal
        open={openConfirmDeleteItem}
        onClose={() => setOpenConfirmDeleteItem(false)}
        onConfirmeDelete={handleDeleteItem}
      />
      <EditItemModal
        open={openEditItem}
        onClose={() => setOpenEditItem(false)}
        valueCurrent={valueItem}
        valueNew={valueItem}
        setNewValue={setValueItem}
      />
    </>
  );
};
