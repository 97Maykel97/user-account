import { useState } from 'react';
import type { FormEvent } from 'react';

import { deviceKinds, deviceTypes, MAX_DEVICE_NAME_LENGTH } from '../../data/deviceOptions';

import type { TDeviceKind, TDeviceType } from '../../types/account';

import styles from './DeviceForm.module.scss';

interface IDeviceFormProps {
	onAddDevice: (name: string, type: TDeviceType, kind: TDeviceKind) => void;
}

function DeviceForm({ onAddDevice }: IDeviceFormProps) {
	const [name, setName] = useState('');
	const [type, setType] = useState<TDeviceType>('Android');
	const [kind, setKind] = useState<TDeviceKind>('phone');
	const [error, setError] = useState('');

	function handleKindChange(nextKind: TDeviceKind) {
		setKind(nextKind);
		if (nextKind === 'pc' && type === 'Android') {
			setType('Windows');
		}
	}

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const trimmedName = name.trim();

		if (!trimmedName) {
			setError('Введите название устройства.');
			return;
		}

		if (trimmedName.length > MAX_DEVICE_NAME_LENGTH) {
			setError(`Название должно быть не длиннее ${MAX_DEVICE_NAME_LENGTH} символов.`);
			return;
		}

		onAddDevice(trimmedName, type, kind);
		setName('');
		setType('Android');
		setKind('phone');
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
						<option key={option} value={option} disabled={kind === 'pc' && option === 'Android'}>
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
