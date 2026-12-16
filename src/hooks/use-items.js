// packages
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
// services
import { itemsService } from '@/services';

export function useItems() {
	const [items, setItems] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		itemsService.list()
			.then(setItems)
			.catch((error) => toast.error(error.message))
			.finally(() => setIsLoading(false));
	}, []);

	// show the error instead of throwing into an event handler
	const run = async (action) => {
		try {
			await action();
		} catch (error) {
			toast.error(error.message);
		}
	};

	const createItem = (data) => run(async () => {
		const item = await itemsService.create(data);
		setItems((list) => [...list, item]);
	});

	const updateItem = (id, data) => run(async () => {
		const item = await itemsService.update(id, data);
		setItems((list) => list.map((i) => (i.id === id ? item : i)));
	});

	const removeItem = (id) => run(async () => {
		await itemsService.remove(id);
		setItems((list) => list.filter((i) => i.id !== id));
	});

	return { items, isLoading, createItem, updateItem, removeItem };
}
