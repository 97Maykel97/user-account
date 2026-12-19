import { useEffect, useState } from 'react';

import { readStorage, writeStorage } from '../utils/storage';

export function useLocalStorage<T>(
	key: string,
	initialValue: T,
	isValid: (value: unknown) => value is T,
) {
	const [initialData] = useState(() => readStorage(key, initialValue, isValid));

	const [value, setValue] = useState<T>(initialData.value);

	const [hasStorageError, setHasStorageError] = useState(!initialData.canSave);

	useEffect(() => {
		if (!initialData.canSave) {
			return;
		}

		let cancelled = false;

		queueMicrotask(() => {
			if (cancelled) {
				return;
			}

			const saved = writeStorage(key, value);
			setHasStorageError(!saved);
		});

		return () => {
			cancelled = true;
		};
	}, [key, value, initialData.canSave]);
	return [value, setValue, hasStorageError] as const;
}
