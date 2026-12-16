// packages
import { Link } from 'react-router';
// contexts
import { useUser } from '@/contexts/user.context';
// components
import { AuthForm } from '../components';

export const AuthSignUpPage = () => {
	const { signUp } = useUser();

	return (
		<div>
			<AuthForm title='Sign up' withUsername onSubmit={signUp} />
			<Link to='/auth/signin'>I already have an account</Link>
		</div>
	);
}
