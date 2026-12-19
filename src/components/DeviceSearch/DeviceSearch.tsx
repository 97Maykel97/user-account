import { MAX_DEVICE_NAME_LENGTH } from '../../data/deviceOptions';

import styles from './DeviceSearch.module.scss';

interface IDeviceSearchProps {
	search: string;
	onSearchChange: (value: string) => void;
}

function DeviceSearch({ search, onSearchChange }: IDeviceSearchProps) {
	return (
		<label className={styles.search}>
			Поиск устройств:
			<input
				type='search'
				maxLength={MAX_DEVICE_NAME_LENGTH}
				value={search}
				onChange={event => onSearchChange(event.target.value)}
				placeholder='Введите название'
			/>
		</label>
	);
}

export default DeviceSearch;
