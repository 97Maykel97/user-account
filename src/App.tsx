import { useState } from 'react';

import UserInfo from './components/UserInfo/UserInfo';
import SubscriptionInfo from './components/SubscriptionInfo/SubscriptionInfo';
import DeviceList from './components/DeviceList/DeviceList';
import DeviceForm from './components/DeviceForm/DeviceForm';
import { user, subscription, initialDevices } from './data/account';
import type { TDeviceKind, TDeviceType } from './types/account';
import styles from './App.module.scss';

function App() {
	const [devices, setDevices] = useState(initialDevices);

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
				<DeviceList devices={devices} onDeleteDevice={handleDeleteDevice} />
				<DeviceForm onAddDevice={handleAddDevice} />
			</div>
		</main>
	);
}

export default App;
