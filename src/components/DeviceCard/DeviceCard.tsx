import phoneIcon from '../../assets/device-phone.svg';
import pcIcon from '../../assets/device-pc.svg';
import tabletIcon from '../../assets/device-tablet.svg';

import type { IDevice, TDeviceKind } from '../../types/account';

import styles from './DeviceCard.module.scss';

interface IDeviceCardProps {
	device: IDevice;
	onDeleteDevice: (id: number) => void;
}

const icons: Record<TDeviceKind, string> = {
	phone: phoneIcon,
	pc: pcIcon,
	tablet: tabletIcon,
};

function DeviceCard({ device, onDeleteDevice }: IDeviceCardProps) {
	return (
		<article className={styles.card}>
			<img className={styles.icon} src={icons[device.kind]} alt='' />
			<h3 className={styles.title}>{device.name}</h3>
			<p className={styles.detail}>Тип: {device.type}</p>
			<button type='button' onClick={() => onDeleteDevice(device.id)}>
				X
			</button>
		</article>
	);
}

export default DeviceCard;
