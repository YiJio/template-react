import { request } from './client';

export const itemsService = {
	async list() {
		return (await request('/items')).items;
	},
	async get(id) {
		return (await request(`/items/${id}`)).item;
	},
	async create(data) {
		return (await request('/items', { method: 'POST', body: data })).item;
	},
	async update(id, data) {
		return (await request(`/items/${id}`, { method: 'PATCH', body: data })).item;
	},
	async remove(id) {
		await request(`/items/${id}`, { method: 'DELETE' });
	},
};
