import { createContext, useState } from 'react';

export const LoginContext = createContext({ user: '', setUser: () => {} });

export function LoginProvider({ children }) {
	const [user, setUser] = useState('');

	return (
		<LoginContext.Provider value={{ user, setUser }}>
			{children}
		</LoginContext.Provider>
	);
}
