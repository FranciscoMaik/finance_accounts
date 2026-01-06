import type { ISubListUser } from '@/types/tablesSupabase';
import { create } from 'zustand';

interface ISubListStore {
  subList: ISubListUser[];
  setSubList: (subList: ISubListUser[]) => void;
  updateSubList: (id: number, title: string, is_show: boolean) => void;
  deleteSubList: (id: number) => void;
}

export const useSubListStore = create<ISubListStore>((set) => ({
  subList: [],
  setSubList: (subList) => set({ subList }),
  updateSubList: (id, title, is_show) =>
    set((state) => ({
      subList: state.subList.map((subList) =>
        subList.id === id ? { ...subList, title, is_show } : subList
      ),
    })),
  deleteSubList: (id) =>
    set((state) => ({
      subList: state.subList.filter((subList) => subList.id !== id),
    })),
}));
