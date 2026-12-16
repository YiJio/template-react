// sample CRUD: replace "item" with your resource
// hooks
import { useItems } from '@/hooks/use-items';
// components
import { Button } from '@/components';

export const DashboardItemsPage = () => {
	const { items, isLoading, createItem, updateItem, removeItem } = useItems();

	const handleSubmit = (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		createItem(Object.fromEntries(new FormData(form)));
		form.reset();
	};

	const rename = (item) => {
		const title = window.prompt('New title', item.title);
		if (title) updateItem(item.id, { title });
	};

	if (isLoading) return <>Loading...</>;

	return (
		<section>
			<h1>Items</h1>
			<form onSubmit={handleSubmit}>
				<input name='title' placeholder='Title' required />
				<Button type='submit'>Add</Button>
			</form>
			<ul>
				{items.map((item) => (
					<li key={item.id}>
						{item.title}
						<Button variant='ghost' onClick={() => rename(item)}>Rename</Button>
						<Button variant='ghost' onClick={() => removeItem(item.id)}>Delete</Button>
					</li>
				))}
			</ul>
		</section>
	);
}
