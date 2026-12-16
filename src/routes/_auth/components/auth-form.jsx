// packages
import toast from 'react-hot-toast';
// components
import { Button } from '@/components';

export const AuthForm = ({ title, withUsername = false, onSubmit }) => {
	const handleSubmit = async (event) => {
		event.preventDefault();
		try {
			await onSubmit(Object.fromEntries(new FormData(event.currentTarget)));
		} catch (error) {
			toast.error(error.message);
		}
	};

	return (
		<form className='auth__form' onSubmit={handleSubmit}>
			<h1>{title}</h1>
			{withUsername && <label>Username <input name='username' required minLength={3} /></label>}
			<label>Email <input name='email' type='email' required /></label>
			<label>Password <input name='password' type='password' required minLength={withUsername ? 12 : 1} /></label>
			<Button type='submit'>{title}</Button>
		</form>
	);
}
