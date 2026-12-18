import type { IDevice } from '../../types/account';
import DeviceCard from '../DeviceCard/DeviceCard';
import styles from './DeviceList.module.scss';

interface IDeviceListProps {
	devices: IDevice[];
	onDeleteDevice: (id: number) => void;
}

function DeviceList({ devices, onDeleteDevice }: IDeviceListProps) {
	return (
		<section className={styles.list}>
			<h2 className={styles.title}>Мои устройства</h2>
			<p className={styles.count}>
				{devices.length === 0
					? 'У вас пока нет подключённых устройств'
					: `Всего устройств: ${devices.length}`}
			</p>

			{devices.map(device => (
				<DeviceCard
					key={device.id}
					device={device}
					onDeleteDevice={onDeleteDevice}
				/>
			))}
		</section>
	);
}

export default DeviceList;
