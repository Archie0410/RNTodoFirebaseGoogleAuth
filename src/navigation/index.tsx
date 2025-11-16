import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ActivityIndicator, View } from 'react-native';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AddEditTodoScreen from '../screens/AddEditTodoScreen';
import TodoDetailScreen from '../screens/TodoDetailScreen';

export type RootStackParamList = {
	Auth: undefined;
	App: undefined;
	AddEditTodo: { id?: string } | undefined;
	TodoDetail: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function AppTabs({ onToggleTheme, isDark }: { onToggleTheme: () => void; isDark: boolean }) {
	return (
		<Tab.Navigator
			screenOptions={({ route }) => ({
				tabBarIcon: ({ color, size }) => {
					const name = route.name === 'Home' ? 'check-circle-outline' : 'account-circle';
					return <Icon name={name} size={size} color={color} />;
				},
			})}
		>
			<Tab.Screen name="Home" options={{ headerShown: false }}>
				{() => <HomeScreen onToggleTheme={onToggleTheme} isDark={isDark} />}
			</Tab.Screen>
			<Tab.Screen name="Profile" component={ProfileScreen} />
		</Tab.Navigator>
	);
}

export function RootNavigator({
	user,
	initializing,
	onToggleTheme,
	isDark,
}: {
	user: any;
	initializing: boolean;
	onToggleTheme: () => void;
	isDark: boolean;
}) {
	if (initializing) {
		return (
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
				<ActivityIndicator />
			</View>
		);
	}

	return (
		<Stack.Navigator>
			{user ? (
				<>
					<Stack.Screen name="App" options={{ headerShown: false }}>
						{() => <AppTabs onToggleTheme={onToggleTheme} isDark={isDark} />}
					</Stack.Screen>
					<Stack.Screen name="AddEditTodo" component={AddEditTodoScreen} options={{ title: 'Todo' }} />
					<Stack.Screen name="TodoDetail" component={TodoDetailScreen} options={{ title: 'Details' }} />
				</>
			) : (
				<Stack.Screen name="Auth" component={LoginScreen} options={{ headerShown: false }} />
			)}
		</Stack.Navigator>
	);
}

