// services/notification.ts
import toast from 'react-hot-toast';

export const notification = {
	success: (title: string, msg = '') => toast.success(`${title}: ${msg}`),
	error: (title: string, msg = '') => toast.error(`${title}: ${msg}`),
	warn: (title: string, msg = '') => toast(`${title}: ${msg}`),
	clear: () => toast.dismiss(),
};
