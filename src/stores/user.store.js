// packages
import { create } from 'zustand';

export const useUserStore = create((set) => ({
	name: '',
	setName: (newName) => set((state) => ({ name: newName })),
}));

/*

usage:
const userStore = useUserStore((state) => state);
userStore.name;
userStore.setName();

*/