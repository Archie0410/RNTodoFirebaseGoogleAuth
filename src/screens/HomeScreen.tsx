import React from 'react';
import { View, FlatList } from 'react-native';
import { Appbar, FAB, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen({ onToggleTheme, isDark }: { onToggleTheme: () => void; isDark: boolean }) {
	const navigation = useNavigation<any>();

	return (
		<View style={{ flex: 1 }}>
			<Appbar.Header>
				<Appbar.Content title="Tasks" />
				<Appbar.Action icon={isDark ? 'weather-sunny' : 'weather-night'} onPress={onToggleTheme} accessibilityLabel="Toggle theme" />
			</Appbar.Header>
			<FlatList data={[]} keyExtractor={(i, idx) => String(idx)} renderItem={() => null} ListEmptyComponent={<Text style={{ padding: 16 }}>No tasks yet</Text>} />
			<FAB style={{ position: 'absolute', right: 16, bottom: 16 }} icon="plus" onPress={() => navigation.navigate('AddEditTodo')} accessibilityLabel="Add task" />
		</View>
	);
}

