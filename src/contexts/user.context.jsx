/* eslint-disable react-refresh/only-export-components */
// packages
import { createContext, useContext, useEffect, useState } from 'react';
// services
import { authService } from '@/services';

const UserContext = createContext(undefined);

export function useUser() {
	const context = useContext(UserContext);
	if (context === undefined || context === null) {
		throw new Error('useUser must be used within a UserProvider');
	}
	return context;
}

export const UserProvider = ({ children }) => {
	// states
	const [user, setUser] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		authService.getCurrentUser()
			.then(setUser)
			.catch(console.error)
			.finally(() => setIsLoading(false));
	}, []);

	const signIn = async (data) => setUser(await authService.signIn(data));
	const signUp = async (data) => setUser(await authService.signUp(data));
	const signOut = async () => {
		await authService.signOut();
		setUser(null);
	};

	return (
		<UserContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
			{children}
		</UserContext.Provider>
	);
};

export default UserContext;
