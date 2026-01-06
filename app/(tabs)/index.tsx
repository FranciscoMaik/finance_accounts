import { ButtonList, FloatingButton, WrapperPage } from '@/components';
import { ModalAddList } from '@/components/modals';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/settings/supabase';
import type { IListUser } from '@/types/tablesSupabase';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { session } = useAuth();

  const [open, setOpen] = useState(false);
  const [lists, setLists] = useState<IListUser[]>([]);

  async function getLists() {
    const { data, error } = (await supabase
      .from('lists_user')
      .select('*')
      .or(`user_id.eq.${session?.user.id},ids_shared.cs.{${session?.user.id}}`)
      .order('created_at', { ascending: false })) as { data: IListUser[] | []; error: any };
    if (error) {
      console.error(error);
    } else {
      setLists(data);
    }
  }

  useEffect(() => {
    getLists();
  }, [session]);
  return (
    <>
      <WrapperPage title="Listas" goBack={false}>
        <FlatList
          data={lists}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <ButtonList
              key={item.id}
              title={item.title}
              onPress={() => router.push(`/detailsList?id=${item.id}&title=${item.title}`)}
            />
          )}
        />
        <FloatingButton title="+" onPress={() => setOpen(true)} />
      </WrapperPage>
      <ModalAddList open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  separator: {
    height: 12,
  },
});
