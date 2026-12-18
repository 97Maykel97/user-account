import type { IDevice, ISubscription, IUser } from '../types/account';

export const user: IUser = {
	name: 'Анна',
	email: 'anna@example.com',
	gender: 'female',
};

export const user2: IUser = {
	name: 'Анна',
	email: 'anna@example.com',
	gender: 'male',
};

export const subscription: ISubscription = {
	isActive: true,
	expiresAt: '2027-11-30',
};

export const initialDevices: IDevice[] = [
	{ id: 1, name: 'Phone', type: 'Android', kind: 'phone' },
	{ id: 2, name: 'PC', type: 'Windows', kind: 'pc' },
	{ id: 3, name: 'Tablet', type: 'iOS', kind: 'tablet' },
	{ id: 4, name: 'Tablet', type: 'iOS', kind: 'tablet' },
];
