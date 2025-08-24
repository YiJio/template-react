// packages
import React, { createContext, useContext, useState } from 'react';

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
	const [name, setName] = useState('');

	return (
		<UserContext.Provider value={{ name, setName }}>
			{children}
		</UserContext.Provider>
	);
};

export default UserContext;