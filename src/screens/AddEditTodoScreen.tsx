import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { Appbar, Button, HelperText, RadioButton, TextInput } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function AddEditTodoScreen() {
	const navigation = useNavigation<any>();
	const route = useRoute<any>();
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');

	const hasError = title.trim().length === 0;

	const onSave = async () => {
		// TODO: Save to Firestore
		navigation.goBack();
	};

	return (
		<>
			<Appbar.Header>
				<Appbar.BackAction onPress={() => navigation.goBack()} />
				<Appbar.Content title={route.params?.id ? 'Edit Task' : 'New Task'} />
				<Appbar.Action icon="content-save" onPress={onSave} accessibilityLabel="Save" />
			</Appbar.Header>
			<ScrollView contentContainerStyle={{ padding: 16 }}>
				<TextInput label="Title" value={title} onChangeText={setTitle} error={hasError} accessibilityLabel="Title" />
				{hasError ? <HelperText type="error">Title is required</HelperText> : null}
				<TextInput label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={3} style={{ marginTop: 12 }} accessibilityLabel="Description" />
				<RadioButton.Group value={priority} onValueChange={(v) => setPriority(v as any)}>
					<RadioButton.Item label="Low" value="Low" />
					<RadioButton.Item label="Medium" value="Medium" />
					<RadioButton.Item label="High" value="High" />
				</RadioButton.Group>
				<Button mode="contained" onPress={onSave} style={{ marginTop: 12 }}>
					Save
				</Button>
			</ScrollView>
		</>
	);
}

