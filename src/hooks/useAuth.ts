import { useEffect, useState } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

export function useAuthInit() {
	const [initializing, setInitializing] = useState(true);
	const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);

	useEffect(() => {
		const unsubscribe = auth().onAuthStateChanged((u) => {
			setUser(u);
			if (initializing) setInitializing(false);
		});
		return unsubscribe;
	}, [initializing]);

	return { user, initializing };
}

