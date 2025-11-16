import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export async function signInWithGoogle() {
	await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
	const { idToken } = await GoogleSignin.signIn();
	const googleCredential = auth.GoogleAuthProvider.credential(idToken);
	return auth().signInWithCredential(googleCredential);
}

export function signOut() {
	return auth().signOut();
}

