import type { IDevice } from '../../types/account';
import DeviceCard from '../DeviceCard/DeviceCard';
import styles from './DeviceList.module.scss';

interface IDeviceListProps {
	devices: IDevice[];
}

function DeviceList({ devices }: IDeviceListProps) {
	return (
		<section className={styles.list}>
			<h2 className={styles.title}>Мои устройства</h2>
			<p className={styles.count}>Всего устройств: {devices.length}</p>

			{devices.map(device => (
				<DeviceCard key={device.id} device={device} />
			))}
		</section>
	);
}

export default DeviceList;
