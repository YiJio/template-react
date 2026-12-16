// each person's items live under users/{uid}/items. protect them with firestore.rules
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore';
import { getFirebaseAuth, getFirebaseDb } from '@/lib/firebase';

const itemsRef = () => {
	const user = getFirebaseAuth().currentUser;
	if (!user) throw new Error('Sign in first.');
	return collection(getFirebaseDb(), 'users', user.uid, 'items');
};

const toItem = (snapshot) => ({ id: snapshot.id, ...snapshot.data() });

export const itemsService = {
	async list() {
		return (await getDocs(itemsRef())).docs.map(toItem);
	},
	async get(id) {
		const snapshot = await getDoc(doc(itemsRef(), id));
		return snapshot.exists() ? toItem(snapshot) : null;
	},
	async create(data) {
		const ref = await addDoc(itemsRef(), { description: '', ...data });
		return this.get(ref.id);
	},
	async update(id, data) {
		await updateDoc(doc(itemsRef(), id), data);
		return this.get(id);
	},
	async remove(id) {
		await deleteDoc(doc(itemsRef(), id));
	},
};
