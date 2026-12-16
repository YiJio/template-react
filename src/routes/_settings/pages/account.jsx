// contexts
import { useUser } from '@/contexts/user.context';

export const SettingsAccountPage = () => {
	const { user } = useUser();

	return (
		<section>
			<h1>Account</h1>
			<p>{user.email}</p>
		</section>
	);
}
