import type { IDevice } from '../../types/account';
import styles from './DeviceCard.module.scss';

interface IDeviceCardProps {
	device: IDevice;
}

function DeviceCard({ device }: IDeviceCardProps) {
	return (
		<article className={styles.card}>
			<h3 className={styles.title}>{device.name}</h3>
			<p className={styles.detail}>Тип: {device.type}</p>
		</article>
	);
}

export default DeviceCard;
