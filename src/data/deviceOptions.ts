export const deviceTypes = ['Windows', 'Android', 'iOS'] as const;
export const MAX_DEVICE_NAME_LENGTH = 30;

export const deviceKinds = [
	{ value: 'phone', label: 'Телефон' },
	{ value: 'pc', label: 'Компьютер' },
	{ value: 'tablet', label: 'Планшет' },
] as const;
