// contexts
import { useUser } from '@/contexts/user.context';

export const DashboardPage = () => {
	const { user } = useUser();

	return (
		<h1>Hello, {user.displayName}</h1>
	);
}
