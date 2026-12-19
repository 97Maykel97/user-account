export const deviceTypes = ['Windows', 'Android', 'iOS'] as const;
export const MAX_DEVICE_NAME_LENGTH = 30;
export const DEFAULT_DEVICE_TYPE = 'Android';
export const DEFAULT_DEVICE_KIND = 'phone';
export const COMPUTER_DEVICE_KIND = 'pc';
export const COMPUTER_UNSUPPORTED_TYPE = 'Android';
export const COMPUTER_FALLBACK_TYPE = 'Windows';

export const deviceKinds = [
	{ value: 'phone', label: 'Телефон' },
	{ value: 'pc', label: 'Компьютер' },
	{ value: 'tablet', label: 'Планшет' },
] as const;
