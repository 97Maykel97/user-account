import DeviceCard from '../DeviceCard/DeviceCard';

import type { IDevice } from '../../types/account';

import styles from './DeviceList.module.scss';

interface IDeviceListProps {
	devices: IDevice[];
	totalDevices: number;
	isSearching: boolean;
	onDeleteDevice: (id: number) => void;
	matchedCount: number;
}

function DeviceList({
	devices,
	totalDevices,
	isSearching,
	matchedCount,
	onDeleteDevice,
}: IDeviceListProps) {
	return (
		<section className={styles.list}>
			<h2 className={styles.title}>Мои устройства</h2>
			<p className={styles.count}>
				{totalDevices === 0
					? 'У вас пока нет подключённых устройств'
					: matchedCount === 0
						? 'Устройства не найдены. Попробуйте изменить запрос.'
						: isSearching
							? `Найдено: ${matchedCount} из ${totalDevices}`
							: `Всего устройств: ${totalDevices}`}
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
