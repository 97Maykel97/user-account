import { useState } from 'react';

import phoneIcon from '../../assets/device-phone.svg';
import pcIcon from '../../assets/device-pc.svg';
import tabletIcon from '../../assets/device-tablet.svg';

import { MAX_DEVICE_NAME_LENGTH } from '../../data/deviceOptions';

import type { IDevice, TDeviceKind } from '../../types/account';

import styles from './DeviceCard.module.scss';

interface IDeviceCardProps {
	device: IDevice;
	onDeleteDevice: (id: number) => void;
	onRenameDevice: (id: number, name: string) => void;
}

const icons: Record<TDeviceKind, string> = {
	phone: phoneIcon,
	pc: pcIcon,
	tablet: tabletIcon,
};

function DeviceCard({
	device,
	onDeleteDevice,
	onRenameDevice,
}: IDeviceCardProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [editedName, setEditedName] = useState(device.name);
	const [error, setError] = useState('');

	function handleSave() {
		const trimmedName = editedName.trim();

		if (!trimmedName) {
			setError('Введите название устройства.');
			return;
		}

		if (trimmedName.length > MAX_DEVICE_NAME_LENGTH) {
			setError(`Не более ${MAX_DEVICE_NAME_LENGTH} символов.`);
			return;
		}

		onRenameDevice(device.id, trimmedName);
		setError('');
		setIsEditing(false);
	}

	function handleCancel() {
		setEditedName(device.name);
		setError('');
		setIsEditing(false);
	}
	return (
		<article className={styles.card}>
			<img className={styles.icon} src={icons[device.kind]} alt='' />
			{isEditing ? (
				<div className={styles.editor}>
					<input
						aria-label='Название устройства'
						value={editedName}
						maxLength={MAX_DEVICE_NAME_LENGTH}
						onChange={event => setEditedName(event.target.value)}
					/>
					{error && <p role='alert' className={styles.error}>{error}</p>}
					<div className={styles.actions}>
						<button type='button' onClick={handleSave}>Сохранить</button>
						<button type='button' onClick={handleCancel}>Отмена</button>
					</div>
				</div>
			) : (
				<h3 className={styles.title}>{device.name}</h3>
			)}
			<p className={styles.detail}>Тип: {device.type}</p>
			<button type='button' aria-label={`Удалить ${device.name}`} onClick={() => onDeleteDevice(device.id)}>
				X
			</button>
			{!isEditing && (
				<div className={styles.actions}>
					<button type='button' onClick={() => { setEditedName(device.name); setIsEditing(true); }}>
						Редактировать
					</button>
				</div>
			)}
		</article>
	);
}

export default DeviceCard;
