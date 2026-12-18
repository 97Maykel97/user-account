import UserInfo from './components/UserInfo/UserInfo';
import SubscriptionInfo from './components/SubscriptionInfo/SubscriptionInfo';
import DeviceList from './components/DeviceList/DeviceList';
import { user, subscription, initialDevices } from './data/account';
import styles from './App.module.scss';

function App() {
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
				<DeviceList devices={initialDevices} />
			</div>
		</main>
	);
}

export default App;
