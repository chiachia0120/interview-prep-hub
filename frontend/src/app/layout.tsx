'use client';
import Header from '@/components/Header';
import './globals.css';
import { usePathname } from 'next/navigation';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathname = usePathname();
	const hideHeaderRoutes = ['/login', '/register'];
	const shouldHideHeader = hideHeaderRoutes.includes(pathname);

	return (
		<html lang="en">
			<body>
				{!shouldHideHeader && <Header />}
				<main>{children}</main>
				<Toaster position="top-right" />
			</body>
		</html>
	);
}
