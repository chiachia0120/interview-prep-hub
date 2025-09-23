'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { login } from '@/lib/api';
import Loading from '@/components/Loading';
import { notification } from '@/services/notification';

export default function LoginPage() {
	const router = useRouter();
	const [account, setAccount] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);

	async function handleLogin(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);

		try {
			const data = await login({ account, password });
			localStorage.setItem('token', data.token);
			localStorage.setItem('account', data.account);
			localStorage.setItem('userId', data.id.toString());
			Cookies.set('token', data.token, { expires: 1 });
			notification.success('Login successful', 'Welcome!');
			router.push('/checklist');
		} catch (err) {
			console.error(err);
			const message =
				err instanceof Error ? err.message : 'Login failed - server error';
			notification.error('Login failed', message);
		} finally {
			setLoading(false);
		}
	}

	if (loading) {
		return <Loading />;
	}

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-50">
			<form
				onSubmit={handleLogin}
				className="bg-white p-6 rounded shadow-md w-full max-w-sm"
			>
				<h1 className="text-2xl font-bold mb-4">Login</h1>

				<input
					type="text"
					placeholder="account"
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
					className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
				>
					{loading ? 'Logging in...' : 'Login'}
				</button>

				<p className="text-sm mt-4 text-center">
					No account?{' '}
					<a href="/register" className="text-blue-600 hover:underline">
						Register
					</a>
				</p>
			</form>
		</div>
	);
}
