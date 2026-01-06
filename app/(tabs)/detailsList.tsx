import { ButtonList, FloatingButton, WrapperPage } from '@/components';
import { InformationModal, ModalAddSubList } from '@/components/modals';
import { supabase } from '@/settings/supabase';
import { useSubListStore } from '@/store';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';

export default function DetailsList() {
  const { id, title } = useLocalSearchParams();
  const router = useRouter();
  const { setSubList, subList } = useSubListStore();

  const [open, setOpen] = useState(false);
  const [openInformation, setOpenInformation] = useState(false);
  const [loading, setLoading] = useState(false);

  async function getListItems() {
    setLoading(true);
    const { data, error } = await supabase.from('sublist_user').select('*').eq('id_list', id);
    if (error) {
      console.error(error);
    } else {
      const orderedData = data.sort((a, b) => a.created_at.localeCompare(b.created_at));
      setSubList(orderedData);
    }
    setLoading(false);
  }

  useEffect(() => {
    getListItems();
  }, [id]);

  return (
    <>
      <WrapperPage
        title={title as string}
        goBack={true}
        information={() => setOpenInformation(true)}
      >
        {loading ? (
          <ActivityIndicator
            className="flex-1 items-center justify-center"
            size="large"
            color="#0000ff"
          />
        ) : (
          <FlatList
            data={subList}
            keyExtractor={(item) => item.id.toString()}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <ButtonList
                key={item.id}
                title={item.title}
                onPress={() => router.push(`/listItems?id=${item.id}&title=${item.title}`)}
                onLongPress={() => router.push(`/editList?id=${item.id}&title=${item.title}`)}
              />
            )}
            refreshControl={<RefreshControl refreshing={loading} onRefresh={getListItems} />}
          />
        )}
        <FloatingButton title="+" onPress={() => setOpen(true)} />
      </WrapperPage>
      <ModalAddSubList
        open={open}
        onClose={() => setOpen(false)}
        idList={Number(id)}
        getSubLists={getListItems}
      />
      <InformationModal open={openInformation} onClose={() => setOpenInformation(false)}>
        <Text>Aperte e segure em uma lista para editar ou deletar.</Text>
        <View className="h-2 mb-2 border-b border-gray-300" />
        <Text>Clique no botão + para adicionar uma nova lista.</Text>
      </InformationModal>
    </>
  );
}

const styles = StyleSheet.create({
  separator: {
    height: 12,
  },
});
