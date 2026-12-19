export function readStorage<T>(
	key: string,
	initialValue: T,
	isValid: (value: unknown) => value is T,
): { value: T; canSave: boolean } {
	try {
		const savedValue = localStorage.getItem(key);

		if (savedValue === null) {
			return { value: initialValue, canSave: true };
		}

		const parsed: unknown = JSON.parse(savedValue);

		if (!isValid(parsed)) {
			return { value: initialValue, canSave: false };
		}

		return { value: parsed, canSave: true };
	} catch {
		return { value: initialValue, canSave: false };
	}
}

export function writeStorage<T>(key: string, value: T): boolean {
	try {
		const json = JSON.stringify(value);

		if (json === undefined) {
			return false;
		}

		localStorage.setItem(key, json);
		return true;
	} catch {
		return false;
	}
}
