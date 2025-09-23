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
export const signup = (data: { account: string; password: string }) =>
	request('/auth/signup', { method: 'POST', body: JSON.stringify(data) });

export const login = (data: { account: string; password: string }) =>
	request('/auth/login', { method: 'POST', body: JSON.stringify(data) });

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
