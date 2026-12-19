import femaleAvatar from '../../assets/user-avatar-woman.png';
import maleAvatar from '../../assets/user-avatar-man.png';

import type { IUser, TGender } from '../../types/account';

import styles from './UserInfo.module.scss';

interface IUserInfoProps {
	user: IUser;
}

const avatars: Record<TGender, string> = {
	female: femaleAvatar,
	male: maleAvatar,
};

function UserInfo({ user }: IUserInfoProps) {
	return (
		<section className={styles.card}>
			<img
				className={styles.avatar}
				src={avatars[user.gender]}
				alt={`Аватар ${user.name}`}
			/>

			<div>
				<h2 className={styles.title}>Пользователь: </h2>
				<p className={styles.greeting}>Имя: {user.name}</p>
				<p className={styles.email}>
					Электронная почта:{' '}
					<a className={styles.email} href={`mailto:${user.email}`}>
						{user.email}
					</a>
				</p>
			</div>
		</section>
	);
}

export default UserInfo;
