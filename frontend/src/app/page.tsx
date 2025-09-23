'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Loading from '@/components/Loading';

export default function Home() {
	const router = useRouter();

	useEffect(() => {
		const userId = localStorage.getItem('userId');

		if (userId) {
			router.replace('/checklist');
		} else {
			router.replace('/login');
		}
	}, [router]);

	return <Loading />;
}
