// talks to template-node / template-nest. cookies hold the session
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const send = (path, { method = 'GET', body } = {}) => fetch(`${API_URL}${path}`, {
	method,
	credentials: 'include',
	headers: body ? { 'Content-Type': 'application/json' } : undefined,
	body: body ? JSON.stringify(body) : undefined,
});

let refreshing;

export async function request(path, options) {
	let response = await send(path, options);

	// access token expired: refresh once (shared by parallel requests), then retry
	if (response.status === 401 && !path.startsWith('/auth/sign')) {
		refreshing ??= send('/auth/refresh', { method: 'POST' }).finally(() => { refreshing = null; });
		if ((await refreshing).ok) response = await send(path, options);
	}

	const data = await response.json().catch(() => ({}));
	if (!response.ok) {
		const error = new Error(data.error || 'Request failed.');
		error.status = response.status;
		throw error;
	}
	return data;
}
