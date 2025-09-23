'use client';

import { useEffect, useState } from 'react';
import {
	getChecklist,
	addChecklistItem,
	deleteChecklistItem,
	updateChecklistItem,
} from '@/lib/api';
import { FaEdit, FaSave, FaTrash } from 'react-icons/fa';

type ChecklistItem = {
	id: number;
	text: string;
};

export default function ChecklistPage() {
	const [items, setItems] = useState<ChecklistItem[]>([]);
	const [newItem, setNewItem] = useState('');
	const [editingId, setEditingId] = useState<number | null>(null);
	const [editingText, setEditingText] = useState('');

	const userId = Number(localStorage.getItem('userId'));

	// 讀取 checklist
	async function fetchItems() {
		try {
			const data = await getChecklist(userId);
			setItems(data);
		} catch (err) {
			console.error(err);
		}
	}

	// 新增 item
	async function addItem() {
		if (!newItem.trim()) return;
		try {
			const updatedItems = await addChecklistItem(userId, newItem);
			setItems(updatedItems); // <-- 用後端回傳的清單更新 state
			setNewItem('');
		} catch (err) {
			console.error(err);
		}
	}

	// 刪除 item
	async function deleteItem(id: number) {
		try {
			const updatedItems = await deleteChecklistItem(id);
			setItems(updatedItems);
		} catch (err) {
			console.error(err);
		}
	}

	// 更新 item
	async function updateItem(id: number) {
		try {
			const updatedItems = await updateChecklistItem(id, editingText);
			setItems(updatedItems); // <-- 更新清單
			setEditingId(null);
			setEditingText('');
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		fetchItems();
	}, []);

	return (
		<div className="flex flex-col items-center min-h-screen p-6 bg-gray-50">
			<h1 className="text-2xl font-bold mb-6">Checklist ✅</h1>

			{/* 新增表單 */}
			<form
				onSubmit={(e) => {
					e.preventDefault();
					addItem();
				}}
				className="flex mb-6 w-full max-w-md"
			>
				<input
					type="text"
					value={newItem}
					onChange={(e) => setNewItem(e.target.value)}
					placeholder="Add a new task..."
					className="border p-2 rounded-l w-full"
				/>
				<button
					type="submit"
					className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700"
				>
					+
				</button>
			</form>

			{/* 清單列表 */}
			<ul className="w-full max-w-md space-y-2">
				{items.map((item) => (
					<li
						key={item.id}
						className="flex justify-between items-center bg-white p-3 rounded shadow"
					>
						{editingId === item.id ? (
							<input
								value={editingText}
								onChange={(e) => setEditingText(e.target.value)}
								className="border p-1 flex-grow mr-2"
							/>
						) : (
							<span>{item.text}</span>
						)}
						<div className="flex gap-2">
							{editingId === item.id ? (
								<button
									onClick={() => updateItem(item.id)}
									className="text-green-600 hover:underline"
								>
									<FaSave />
								</button>
							) : (
								<button
									onClick={() => {
										setEditingId(item.id);
										setEditingText(item.text);
									}}
									className="text-blue-400 hover:underline"
								>
									<FaEdit />
								</button>
							)}
							<button
								onClick={() => deleteItem(item.id)}
								className="text-red-600 hover:underline"
							>
								<FaTrash />
							</button>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
