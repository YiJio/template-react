import { getSupabase } from '@/lib/supabase';

const toUser = (user) => user && { id: user.id, email: user.email, username: user.user_metadata?.username, displayName: user.user_metadata?.username };

const unwrap = ({ data, error }) => { if (error) throw error; return data; };

export const authService = {
	async signUp({ email, password, username }) {
		const data = unwrap(await getSupabase().auth.signUp({ email, password, options: { data: { username } } }));
		// with email confirmation on, there is no session until the link is clicked
		return data.session ? toUser(data.user) : null;
	},
	async signIn({ email, password }) {
		return toUser(unwrap(await getSupabase().auth.signInWithPassword({ email, password })).user);
	},
	async signOut() {
		unwrap(await getSupabase().auth.signOut());
	},
	async getCurrentUser() {
		const { data } = await getSupabase().auth.getSession();
		return toUser(data.session?.user) ?? null;
	},
};
