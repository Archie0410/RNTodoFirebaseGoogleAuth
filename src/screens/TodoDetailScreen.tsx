import React from 'react';
import { View } from 'react-native';
import { Appbar, Text } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function TodoDetailScreen() {
	const navigation = useNavigation<any>();
	const route = useRoute<any>();
	const { id } = route.params as { id: string };

	return (
		<>
			<Appbar.Header>
				<Appbar.BackAction onPress={() => navigation.goBack()} />
				<Appbar.Content title="Task Details" />
			</Appbar.Header>
			<View style={{ flex: 1, padding: 16 }}>
				<Text>Task ID: {id}</Text>
			</View>
		</>
	);
}

