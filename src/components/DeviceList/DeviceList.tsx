import DeviceCard from '../DeviceCard/DeviceCard';

import type { IDevice } from '../../types/account';

import styles from './DeviceList.module.scss';

interface IDeviceListProps {
	devices: IDevice[];
	totalDevices: number;
	isSearching: boolean;
	matchedCount: number;
	hasPagination: boolean;
	onDeleteDevice: (id: number) => void;
	onRenameDevice: (id: number, name: string) => void;
}

function DeviceList({
	devices,
	totalDevices,
	isSearching,
	matchedCount,
	hasPagination,
	onDeleteDevice,
	onRenameDevice,
}: IDeviceListProps) {
	return (
		<section className={`${styles.list} ${hasPagination ? styles.paginated : ''}`}>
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
					onRenameDevice={onRenameDevice}
				/>
			))}
		</section>
	);
}

export default DeviceList;
