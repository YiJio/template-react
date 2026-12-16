// packages
import { Link, Navigate, Outlet } from 'react-router';
// contexts
import { useUser } from '@/contexts/user.context';
// components
import { Button } from '@/components';
// css
import './index.css';

export const DashboardLayout = () => {
	const { user, isLoading, signOut } = useUser();

	if (isLoading) return <>Loading...</>;
	// this only hides the page; your backend or database rules protect the data
	if (!user) return <Navigate to='/auth/signin' replace />;

	return (
		<div className='dashboard'>
			<nav className='dashboard__nav'>
				<Link to='/dashboard'>Dashboard</Link>
				<Link to='/dashboard/items'>Items</Link>
				<Link to='/settings/account'>Account</Link>
				<Button variant='ghost' onClick={signOut}>Sign out</Button>
			</nav>
			<Outlet />
		</div>
	);
}
