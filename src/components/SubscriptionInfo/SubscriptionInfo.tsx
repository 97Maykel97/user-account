import { formatDate } from '../../utils/date';

import type { ISubscription } from '../../types/account';

import styles from './SubscriptionInfo.module.scss';

interface ISubscriptionInfoProps {
	subscription: ISubscription;
}

function SubscriptionInfo({ subscription }: ISubscriptionInfoProps) {
	return (
		<section className={styles.card}>
			<h2 className={styles.title}>Моя подписка</h2>

			<p className={styles.detail}>
				Статус: {subscription.isActive ? 'Активна' : 'Неактивна'}
			</p>

			<p className={styles.detail}>
				Действует до: {formatDate(subscription.expiresAt)}
			</p>
		</section>
	);
}

export default SubscriptionInfo;
