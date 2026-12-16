// packages
import { Link } from 'react-router';
// contexts
import { useUser } from '@/contexts/user.context';
// components
import { AuthForm } from '../components';

export const AuthSignInPage = () => {
	const { signIn } = useUser();

	return (
		<div>
			<AuthForm title='Sign in' onSubmit={signIn} />
			<Link to='/auth/signup'>Create an account</Link>
		</div>
	);
}
