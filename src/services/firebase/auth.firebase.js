import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase';

const toUser = (user) => user && { id: user.uid, email: user.email, username: user.displayName, displayName: user.displayName };

export const authService = {
	async signUp({ email, password, username }) {
		const { user } = await createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
		await updateProfile(user, { displayName: username });
		return toUser(user);
	},
	async signIn({ email, password }) {
		return toUser((await signInWithEmailAndPassword(getFirebaseAuth(), email, password)).user);
	},
	async signOut() {
		await signOut(getFirebaseAuth());
	},
	async getCurrentUser() {
		const auth = getFirebaseAuth();
		await auth.authStateReady();
		return toUser(auth.currentUser);
	},
};
