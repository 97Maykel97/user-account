import { useState } from 'react';
import type { TDeviceKind, TDeviceType } from '../../types/account';
import type { FormEvent } from 'react';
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
					<option value='phone'>Телефон</option>
					<option value='pc'>Компьютер</option>
					<option value='tablet'>Планшет</option>
				</select>
			</label>
			<label>
				Тип устройства:
				<select
					value={type}
					onChange={event => setType(event.target.value as TDeviceType)}
				>
					<option value='Android' disabled={kind === 'pc'}>Android</option>
					<option value='Windows'>Windows</option>
					<option value='iOS'>iOS</option>
				</select>
			</label>
			{error && <p>{error}</p>}
			<button type='submit'> Добавить устройство</button>
		</form>
	);
}

export default DeviceForm;
