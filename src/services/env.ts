type Env = {
	GOOGLE_WEB_CLIENT_ID?: string;
	FIREBASE_API_KEY?: string;
	FIREBASE_AUTH_DOMAIN?: string;
	FIREBASE_PROJECT_ID?: string;
	FIREBASE_STORAGE_BUCKET?: string;
	FIREBASE_MESSAGING_SENDER_ID?: string;
	FIREBASE_APP_ID?: string;
};

let cache: Env | null = null;

export function getEnv(): Env {
	if (cache) return cache;
	try {
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const env = require('../../env.json');
		cache = env;
		return env;
	} catch {
		cache = {};
		return {};
	}
}

