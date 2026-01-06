import { ButtonList, FloatingButton, WrapperPage } from '@/components';
import { ModalAddSubList } from '@/components/modals';
import { supabase } from '@/settings/supabase';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

export default function DetailsList() {
  const { id, title } = useLocalSearchParams();
  const router = useRouter();

  const [data, setData] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function getListItems() {
    setLoading(true);
    const { data, error } = await supabase.from('sublist_user').select('*').eq('id_list', id);
    if (error) {
      console.error(error);
    } else {
      setData(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    getListItems();
  }, [id]);

  return (
    <>
      <WrapperPage title={title as string} goBack={true}>
        {loading ? (
          <ActivityIndicator
            className="flex-1 items-center justify-center"
            size="large"
            color="#0000ff"
          />
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <ButtonList
                key={item.id}
                title={item.title}
                onPress={() => router.push(`/listItems?id=${item.id}&title=${item.title}`)}
              />
            )}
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
    </>
  );
}

const styles = StyleSheet.create({
  separator: {
    height: 12,
  },
});
