import React, { useEffect, useMemo, useState } from 'react';
import { Provider as PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './navigation';
import { configureFirebase } from './services/firebase';
import { useAuthInit } from './hooks/useAuth';
import { getEnv } from './services/env';

const THEME_KEY = 'app_theme_preference';

export default function App() {
	const [isDark, setIsDark] = useState(false);
	const { user, initializing } = useAuthInit();

	useEffect(() => {
		(async () => {
			const stored = await AsyncStorage.getItem(THEME_KEY);
			if (stored) setIsDark(stored === 'dark');
		})();
	}, []);

	useEffect(() => {
		const env = getEnv();
		configureFirebase();
		if (env.GOOGLE_WEB_CLIENT_ID) {
			GoogleSignin.configure({ webClientId: env.GOOGLE_WEB_CLIENT_ID });
		}
	}, []);

	const theme = useMemo(() => (isDark ? MD3DarkTheme : MD3LightTheme), [isDark]);

	const toggleTheme = async () => {
		const next = !isDark;
		setIsDark(next);
		await AsyncStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
	};

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<PaperProvider theme={theme}>
					<NavigationContainer>
						<RootNavigator user={user} initializing={initializing} onToggleTheme={toggleTheme} isDark={isDark} />
					</NavigationContainer>
				</PaperProvider>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}

