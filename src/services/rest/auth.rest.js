import { request } from './client';

export const authService = {
	async signUp(data) {
		return (await request('/auth/signup', { method: 'POST', body: data })).user;
	},
	async signIn(data) {
		const result = await request('/auth/signin', { method: 'POST', body: data });
		// add a code screen that posts to /auth/totp/verify if you use two-factor
		if (result.mfaRequired) throw new Error('This account needs a two-factor code.');
		return result.user;
	},
	async signOut() {
		await request('/auth/signout', { method: 'POST' });
	},
	async getCurrentUser() {
		try {
			return (await request('/auth/me')).user;
		} catch (error) {
			if (error.status === 401) return null;
			throw error;
		}
	},
};
