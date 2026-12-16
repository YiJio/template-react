// run items.sql once: its row level security is your access control
import { getSupabase } from '@/lib/supabase';

const table = () => getSupabase().from('items');
const unwrap = ({ data, error }) => { if (error) throw error; return data; };

export const itemsService = {
	async list() {
		return unwrap(await table().select('*').order('created_at'));
	},
	async get(id) {
		return unwrap(await table().select('*').eq('id', id).maybeSingle());
	},
	async create(data) {
		return unwrap(await table().insert(data).select().single());
	},
	async update(id, data) {
		return unwrap(await table().update(data).eq('id', id).select().single());
	},
	async remove(id) {
		unwrap(await table().delete().eq('id', id));
	},
};
