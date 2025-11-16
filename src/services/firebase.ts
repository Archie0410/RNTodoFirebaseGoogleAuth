import { getEnv } from './env';
import firestore from '@react-native-firebase/firestore';
import firebaseApp from '@react-native-firebase/app';

let initialized = false;

export function configureFirebase() {
	if (initialized) return;
	const env = getEnv();
	// With react-native-firebase, native config is sourced from google-services.json
	// We can still validate presence for clarity
	if (!firebaseApp.apps.length) {
		// No explicit web config needed; initialization is handled natively
	}
	firestore().settings({ ignoreUndefinedProperties: true });
	firestore().setPersistenceEnabled(true).catch(() => {
		// Persistence may already be enabled; ignore
	});
	initialized = true;
}

