// fake auth for building UI. NOT secure: never ship this
const KEY = 'mock-user';

const read = () => JSON.parse(localStorage.getItem(KEY) || 'null');
const save = (user) => { localStorage.setItem(KEY, JSON.stringify(user)); return user; };

export const authService = {
	async signUp({ email, username }) {
		return save({ id: crypto.randomUUID(), email, username, displayName: username });
	},
	async signIn({ email }) {
		return save({ id: 'mock', email, username: email.split('@')[0], displayName: email.split('@')[0] });
	},
	async signOut() {
		localStorage.removeItem(KEY);
	},
	async getCurrentUser() {
		return read();
	},
};
