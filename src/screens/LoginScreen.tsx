import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

export default function LoginScreen() {
	const [loading, setLoading] = useState(false);

	const handleGoogle = useCallback(async () => {
		try {
			setLoading(true);
			await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
			const { idToken } = await GoogleSignin.signIn();
			const googleCredential = auth.GoogleAuthProvider.credential(idToken);
			await auth().signInWithCredential(googleCredential);
		} catch (e) {
			console.warn('Google sign-in error', e);
		} finally {
			setLoading(false);
		}
	}, []);

	return (
		<View style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
			<Card>
				<Card.Title title="Welcome" subtitle="Sign in to continue" />
				<Card.Content>
					<Text>Use your Google account to sign in.</Text>
				</Card.Content>
				<Card.Actions>
					<Button mode="contained" icon="google" onPress={handleGoogle} loading={loading} disabled={loading}>
						Sign in with Google
					</Button>
				</Card.Actions>
			</Card>
		</View>
	);
}

