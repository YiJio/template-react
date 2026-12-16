// packages
import { createBrowserRouter, Outlet } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Toaster } from 'react-hot-toast';
// contexts/providers
import { ModalProvider } from '@/contexts/modal.context';
import { UserProvider } from '@/contexts/user.context';
// components
import { NotFoundPage } from '@/components';
// pages/routes
import { AuthLayout, AuthPage, AuthSignInPage, AuthSignUpPage } from '@/routes/_auth';
import { DashboardItemsPage, DashboardLayout, DashboardPage } from '@/routes/_dashboard';
import { HomePage } from '@/routes/_home';
import { SettingsAccountPage, SettingsLayout } from '@/routes/_settings';

// providers sit inside the router so they can use navigation hooks
const RootLayout = () => (
	<UserProvider>
		<ModalProvider>
			<Outlet />
			<Toaster />
		</ModalProvider>
	</UserProvider>
);

const router = createBrowserRouter([{
	element: <RootLayout />,
	errorElement: <NotFoundPage />,
	children: [
		{ path: '/', element: <HomePage /> },
		{
			element: <AuthLayout />,
			children: [
				{ path: '/auth', element: <AuthPage /> },
				{ path: '/auth/signin', element: <AuthSignInPage /> },
				{ path: '/auth/signup', element: <AuthSignUpPage /> },
			]
		}, {
			element: <DashboardLayout />,
			children: [
				{ path: '/dashboard', element: <DashboardPage /> },
				{ path: '/dashboard/items', element: <DashboardItemsPage /> },
			]
		}, {
			element: <SettingsLayout />,
			children: [
				{ path: '/settings/account', element: <SettingsAccountPage /> },
			]
		},
		{ path: '*', element: <NotFoundPage /> },
	]
}]);

const App = () => <RouterProvider router={router} />;

export default App;
