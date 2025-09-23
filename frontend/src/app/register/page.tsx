'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signup } from '@/lib/api';
import { notification } from '@/services/notification';

export default function RegisterPage() {
	const router = useRouter();
	const [account, setAccount] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);

	async function handleRegister(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);

		try {
			await signup({ account, password });
			notification.success('Register success', 'Please login.');
			router.push('/login');
		} catch (err) {
			if (err instanceof Error) {
				notification.error('Register failed', err.message);
			} else {
				notification.error('Register failed', 'Unknown error');
			}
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
					type="account"
					placeholder="Account"
					value={account}
					onChange={(e) => setAccount(e.target.value)}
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
