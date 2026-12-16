// packages
import { Link } from 'react-router';

export const HomePage = () => (
	<main>
		<h1>PROJECT</h1>
		<nav>
			<Link to='/auth/signin'>Sign in</Link> | <Link to='/dashboard/items'>Items</Link>
		</nav>
	</main>
);
