import { deviceKinds, deviceTypes } from '../data/deviceOptions';

import type { IDevice } from '../types/account';

function isDevice(value: unknown): value is IDevice {
	if (typeof value !== 'object' || value === null) {
		return false;
	}

	const device = value as Record<string, unknown>;

	return (
		typeof device.id === 'number' &&
		Number.isSafeInteger(device.id) &&
		device.id > 0 &&
		typeof device.name === 'string' &&
		device.name.trim() !== '' &&
		deviceTypes.some(type => type === device.type) &&
		deviceKinds.some(kind => kind.value === device.kind)
	);
}

export function isDeviceList(value: unknown): value is IDevice[] {
	if (!Array.isArray(value)) {
		return false;
	}

	const ids = new Set<number>();

	return value.every((item: unknown) => {
		if (!isDevice(item) || ids.has(item.id)) {
			return false;
		}

		ids.add(item.id);
		return true;
	});
}
