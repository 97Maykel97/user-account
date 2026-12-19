import { useState } from 'react';

import UserInfo from './components/UserInfo/UserInfo';
import SubscriptionInfo from './components/SubscriptionInfo/SubscriptionInfo';
import DeviceList from './components/DeviceList/DeviceList';
import DeviceForm from './components/DeviceForm/DeviceForm';
import DeviceSearch from './components/DeviceSearch/DeviceSearch';
import Pagination from './components/Pagination/Pagination';

import { useLocalStorage } from './hooks/useLocalStorage';

import { user, subscription, initialDevices } from './data/account';
import { appSettings } from './settings/appSettings';
import { isDeviceList } from './utils/deviceValidation';

import type { TDeviceKind, TDeviceType } from './types/account';

import styles from './App.module.scss';

function App() {
	const [devices, setDevices, hasStorageError] = useLocalStorage(
		'devices',
		initialDevices,
		isDeviceList,
	);
	const [search, setSearch] = useState('');
	const [page, setPage] = useState(1);

	const filteredDevices = devices.filter(device =>
		device.name.toLowerCase().includes(search.trim().toLowerCase()),
	);

	const devicesPerPage = appSettings.getDevicesPerPage();

	const totalPages = Math.max(
		1,
		Math.ceil(filteredDevices.length / devicesPerPage),
	);

	const currentPage = Math.min(page, totalPages);
	const startIndex = (currentPage - 1) * devicesPerPage;

	const pageDevices = filteredDevices.slice(
		startIndex,
		startIndex + devicesPerPage,
	);

	function handleAddDevice(name: string, type: TDeviceType, kind: TDeviceKind) {
		setDevices(currentDevices => {
			const nextId =
				Math.max(0, ...currentDevices.map(device => device.id)) + 1;

			const newDevice = {
				id: nextId,
				name,
				type,
				kind,
			};

			return [...currentDevices, newDevice];
		});
	}

	function handleRenameDevice(id: number, name: string) {
		setDevices(currentDevices =>
			currentDevices.map(device =>
				device.id === id ? { ...device, name } : device,
			),
		);
	}

	function handleDeleteDevice(id: number) {
		setDevices(currentDevices =>
			currentDevices.filter(device => device.id !== id),
		);
	}

	return (
		<main className={styles.page}>
			<div className={styles.container}>
				<header className={styles.header}>
					<h1 className={styles.title}>Мой личный кабинет</h1>
					<p className={styles.description}>
						Управляйте данными профиля, подпиской и устройствами.
					</p>
				</header>

				<UserInfo user={user} />
				<SubscriptionInfo subscription={subscription} />
				<DeviceSearch
					search={search}
					onSearchChange={value => {
						setSearch(value);
						setPage(1);
					}}
				/>

				{hasStorageError && (
					<p role='alert'>
						Не удалось прочитать сохранённые устройства. Изменения не
						сохраняются.
					</p>
				)}

				<DeviceList
					devices={pageDevices}
					matchedCount={filteredDevices.length}
					totalDevices={devices.length}
					isSearching={search.trim().length > 0}
					onDeleteDevice={handleDeleteDevice}
					onRenameDevice={handleRenameDevice}
				/>
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					onPageChange={setPage}
				/>
				<DeviceForm onAddDevice={handleAddDevice} />
			</div>
		</main>
	);
}

export default App;
