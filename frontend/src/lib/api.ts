const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function request(path: string, options: RequestInit = {}) {
	const res = await fetch(`${API_URL}${path}`, {
		headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
		...options,
	});
	if (!res.ok) throw new Error(await res.text());
	return res.json();
}

// Auth
export async function signup({
	account,
	password,
}: {
	account: string;
	password: string;
}) {
	const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/signup`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ account, password }),
	});

	if (!res.ok) {
		const error = await res.json();
		throw new Error(error.detail ?? 'Unknown error');
	}

	return res.json();
}

export async function login({
	account,
	password,
}: {
	account: string;
	password: string;
}) {
	const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ account, password }),
	});

	if (!res.ok) {
		const error = await res.json();
		// 統一拋出標準 Error
		throw new Error(error.detail ?? 'Unknown error');
	}

	return res.json();
}

// Checklist
export const getChecklist = (userId: number) => request(`/checklist/${userId}`);

export const addChecklistItem = (userId: number, text: string) =>
	request(`/checklist/${userId}`, {
		method: 'POST',
		body: JSON.stringify({ text }),
	});

export const deleteChecklistItem = (itemId: number) =>
	request(`/checklist/${itemId}`, { method: 'DELETE' });

export const updateChecklistItem = (itemId: number, text: string) =>
	request(`/checklist/${itemId}`, {
		method: 'PUT',
		body: JSON.stringify({ text }),
	});

// Questions
export const getQuestions = () => request('/questions');
export const getQuestion = (id: number) => request(`/questions/${id}`);
export const getRandomQuestion = () => request('/questions/random');

// Answers
export const submitAnswer = (text: string) =>
	request('/answers', { method: 'POST', body: JSON.stringify({ text }) });

// Feedback
export const giveFeedback = (text: string) =>
	request('/feedback', { method: 'POST', body: JSON.stringify({ text }) });
