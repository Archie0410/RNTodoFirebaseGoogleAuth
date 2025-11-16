import React from 'react';
import { View, Image } from 'react-native';
import { Button, List, Text } from 'react-native-paper';
import auth from '@react-native-firebase/auth';

export default function ProfileScreen() {
	const user = auth().currentUser;

	return (
		<View style={{ flex: 1, padding: 16 }}>
			{user?.photoURL ? (
				<Image source={{ uri: user.photoURL }} style={{ width: 96, height: 96, borderRadius: 48, marginBottom: 16 }} />
			) : null}
			<List.Section>
				<List.Item title="Name" description={user?.displayName ?? '-'} left={() => <List.Icon icon="account" />} />
				<List.Item title="Email" description={user?.email ?? '-'} left={() => <List.Icon icon="email" />} />
				<List.Item title="UID" description={user?.uid ?? '-'} left={() => <List.Icon icon="identifier" />} />
			</List.Section>
			<Button mode="contained" onPress={() => auth().signOut()} accessibilityLabel="Sign out">
				Sign out
			</Button>
		</View>
	);
}

