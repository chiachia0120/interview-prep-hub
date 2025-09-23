'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaSignOutAlt, FaEdit, FaCheck, FaChartBar } from 'react-icons/fa';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

export default function Header() {
	const router = useRouter();
	const [loggedIn, setLoggedIn] = useState(false);

	useEffect(() => {
		const token = localStorage.getItem('token');
		setLoggedIn(!!token); // 有 token 才顯示 header
	}, []);

	if (!loggedIn) return null; // 未登入 → 不顯示 Header

	type FeatureMenu = {
		label: string;
		href: string;
		icon?: React.ReactNode;
	};

	const featureMenuList: FeatureMenu[] = [
		{ label: 'Dashboard', icon: <FaChartBar />, href: '/dashboard' },
		{ label: 'Checklist', icon: <FaEdit />, href: '/checklist' },
		{ label: 'Questions', icon: <FaCheck />, href: '/questions' },
	];

	function handleLogout() {
		// 清除 token
		localStorage.removeItem('token');
		localStorage.removeItem('email');
		Cookies.remove('token');

		// 導回 login
		router.push('/login');
	}

	return (
		<div>
			{/* 頂部 Header */}
			<div className="flex items-center justify-between bg-white h-[70px] px-4 shadow">
				<div className="flex items-center gap-4">
					<ul className="flex gap-6 px-6 text-white">
						{featureMenuList.map((menu, idx) => (
							<li key={idx} className="relative group py-2">
								<Link
									href={menu.href}
									className="text-gray-700 hover:text-gray-400 flex items-center cursor-pointer"
								>
									<span className="mr-2">{menu.icon}</span>
									<span>{menu.label}</span>
								</Link>
							</li>
						))}
					</ul>
				</div>
				{/* 右側選單 */}
				<div className="hidden sm:flex items-center gap-6 text-sm">
					<button
						onClick={handleLogout}
						className="flex items-center text-gray-700 hover:text-gray-500 cursor-pointer"
					>
						<FaSignOutAlt className="mr-1" />
						Log out
					</button>
				</div>
			</div>
		</div>
	);
}
