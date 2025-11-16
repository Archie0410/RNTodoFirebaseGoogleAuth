import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export type Priority = 'Low' | 'Medium' | 'High';

export type Subtask = {
	id: string;
	title: string;
	completed: boolean;
};

export type Todo = {
	id: string;
	title: string;
	description?: string;
	priority: Priority;
	dueAt?: FirebaseFirestoreTypes.Timestamp | null;
	tags?: string[];
	imageUrl?: string | null;
	completed: boolean;
	subtasks?: Subtask[];
	ownerUid: string;
	createdAt: FirebaseFirestoreTypes.Timestamp;
	updatedAt: FirebaseFirestoreTypes.Timestamp;
};

const collection = () => firestore().collection('todos');

export function todosQueryByOwner() {
	const uid = auth().currentUser?.uid;
	if (!uid) throw new Error('No auth user');
	return collection().where('ownerUid', '==', uid).orderBy('createdAt', 'desc');
}

export async function createTodo(data: Partial<Todo>) {
	const uid = auth().currentUser?.uid;
	if (!uid) throw new Error('No auth user');
	const now = firestore.FieldValue.serverTimestamp() as any;
	const doc = await collection().add({
		ownerUid: uid,
		completed: false,
		priority: 'Medium',
		createdAt: now,
		updatedAt: now,
		...data,
	});
	return doc.id;
}

export async function updateTodo(id: string, data: Partial<Todo>) {
	const now = firestore.FieldValue.serverTimestamp() as any;
	return collection().doc(id).update({ ...data, updatedAt: now });
}

export function deleteTodo(id: string) {
	return collection().doc(id).delete();
}

export function subscribeTodos(cb: (items: Todo[]) => void) {
	return todosQueryByOwner().onSnapshot((snap) => {
		const items: Todo[] = [];
		snap.forEach((d) => items.push({ id: d.id, ...(d.data() as any) } as Todo));
		cb(items);
	});
}

