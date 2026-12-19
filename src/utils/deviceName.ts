import { MAX_DEVICE_NAME_LENGTH } from '../data/deviceOptions';

export function validateDeviceName(name: string): string {
	const trimmedName = name.trim();

	if (!trimmedName) return 'Введите название устройства.';
	if (trimmedName.length > MAX_DEVICE_NAME_LENGTH) {
		return `Название должно быть не длиннее ${MAX_DEVICE_NAME_LENGTH} символов.`;
	}

	return '';
}
