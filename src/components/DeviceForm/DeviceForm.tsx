import { useState } from 'react';
import type { FormEvent } from 'react';

import {
	COMPUTER_DEVICE_KIND,
	COMPUTER_FALLBACK_TYPE,
	COMPUTER_UNSUPPORTED_TYPE,
	DEFAULT_DEVICE_KIND,
	DEFAULT_DEVICE_TYPE,
	deviceKinds,
	deviceTypes,
	MAX_DEVICE_NAME_LENGTH,
} from '../../data/deviceOptions';
import { validateDeviceName } from '../../utils/deviceName';

import type { TDeviceKind, TDeviceType } from '../../types/account';

import styles from './DeviceForm.module.scss';

interface IDeviceFormProps {
	onAddDevice: (name: string, type: TDeviceType, kind: TDeviceKind) => void;
}

function DeviceForm({ onAddDevice }: IDeviceFormProps) {
	const [name, setName] = useState('');
	const [type, setType] = useState<TDeviceType>(DEFAULT_DEVICE_TYPE);
	const [kind, setKind] = useState<TDeviceKind>(DEFAULT_DEVICE_KIND);
	const [error, setError] = useState('');

	function handleKindChange(nextKind: TDeviceKind) {
		setKind(nextKind);
		if (nextKind === COMPUTER_DEVICE_KIND && type === COMPUTER_UNSUPPORTED_TYPE) {
			setType(COMPUTER_FALLBACK_TYPE);
		}
	}

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const trimmedName = name.trim();

		const validationError = validateDeviceName(trimmedName);
		if (validationError) {
			setError(validationError);
			return;
		}

		onAddDevice(trimmedName, type, kind);
		setName('');
		setType(DEFAULT_DEVICE_TYPE);
		setKind(DEFAULT_DEVICE_KIND);
		setError('');
	}

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<h2 className={styles.title}>Добавить устройство</h2>
			<label>
				Название устройства:
				<input
					type='text'
					maxLength={MAX_DEVICE_NAME_LENGTH}
					value={name}
					onChange={event => setName(event.target.value)}
				/>
			</label>
			<label>
				Вид устройства:
				<select
					value={kind}
					onChange={event => handleKindChange(event.target.value as TDeviceKind)}
				>
					{deviceKinds.map(option => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
			</label>
			<label>
				Тип устройства:
				<select
					value={type}
					onChange={event => setType(event.target.value as TDeviceType)}
				>
					{deviceTypes.map(option => (
						<option key={option} value={option} disabled={kind === COMPUTER_DEVICE_KIND && option === COMPUTER_UNSUPPORTED_TYPE}>
							{option}
						</option>
					))}
				</select>
			</label>
			{error && <p>{error}</p>}
			<button type='submit'> Добавить устройство</button>
		</form>
	);
}

export default DeviceForm;
