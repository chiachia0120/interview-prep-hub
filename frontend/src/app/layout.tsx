'use client';
import Header from '@/components/Header';
import './globals.css';
import { usePathname } from 'next/navigation';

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
			</body>
		</html>
	);
}
