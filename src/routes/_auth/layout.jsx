// packages
import { Navigate, Outlet } from 'react-router';
// contexts
import { useUser } from '@/contexts/user.context';
// css
import './index.css';

export const AuthLayout = () => {
	const { user, isLoading } = useUser();

	if (isLoading) return <>Loading...</>;
	if (user) return <Navigate to='/dashboard' replace />;

	return (
		<main className='auth'>
			<Outlet />
		</main>
	);
}
