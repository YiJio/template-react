// packages
import { atomWithStorage } from 'jotai/utils';

export const arrayAtom = atomWithStorage('array', []);
export const nameAtom = atomWithStorage('name', '');

/*

usage:
const [name] = useAtom(nameAtom);

*/