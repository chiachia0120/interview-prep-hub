'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);

	async function handleRegister(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);

		try {
			const res = await fetch('http://localhost:8000/auth/signup', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password }),
			});

			if (!res.ok) {
				const err = await res.json();
				alert(err.detail || 'Register failed');
				return;
			}

			alert('Register success! Please login.');
			router.push('/login');
		} catch (err) {
			console.error(err);
			alert('Register failed - server error');
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-50">
			<form
				onSubmit={handleRegister}
				className="bg-white p-6 rounded shadow-md w-full max-w-sm"
			>
				<h1 className="text-2xl font-bold mb-4">Register</h1>

				<input
					type="email"
					placeholder="Email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					className="w-full border p-2 mb-3 rounded"
					required
				/>

				<input
					type="password"
					placeholder="Password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className="w-full border p-2 mb-4 rounded"
					required
				/>

				<button
					type="submit"
					disabled={loading}
					className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
				>
					{loading ? 'Registering...' : 'Register'}
				</button>

				<p className="text-sm mt-4 text-center">
					Already have an account?{' '}
					<a href="/login" className="text-blue-600 hover:underline">
						Login
					</a>
				</p>
			</form>
		</div>
	);
}
