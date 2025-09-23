const API_URL = process.env.NEXT_PUBLIC_API_URL;

function apiUrl(path: string) {
	return `${API_URL}${path}`;
}

export async function getChecklist(userId: number) {
	const res = await fetch(apiUrl(`/checklist/${userId}`));
	return res.json();
}

export async function addChecklistItem(userId: number, text: string) {
	const res = await fetch(apiUrl(`/checklist/${userId}`), {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ text }),
	});
	return res.json();
}

export async function updateChecklistItem(itemId: number, text: string) {
	const res = await fetch(apiUrl(`/checklist/${itemId}`), {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ text }),
	});
	return res.json();
}

export async function deleteChecklistItem(itemId: number) {
	const res = await fetch(apiUrl(`/checklist/${itemId}`), {
		method: 'DELETE',
	});
	return res.json();
}
