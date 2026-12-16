const KEY = 'mock-items';

const read = () => JSON.parse(localStorage.getItem(KEY) || '[]');
const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

export const itemsService = {
	async list() {
		return read();
	},
	async get(id) {
		return read().find((item) => item.id === id) ?? null;
	},
	async create(data) {
		const item = { description: '', ...data, id: crypto.randomUUID() };
		save([...read(), item]);
		return item;
	},
	async update(id, data) {
		save(read().map((item) => (item.id === id ? { ...item, ...data } : item)));
		return this.get(id);
	},
	async remove(id) {
		save(read().filter((item) => item.id !== id));
	},
};
