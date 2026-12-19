export function formatDate(date: string): string {
	return date.split('-').reverse().join('.');
}

export function getDaysRemaining(expiresAt: string): number {
	const [year, month, day] = expiresAt.split('-').map(Number);
	const today = new Date();

	const expirationDate = Date.UTC(year, month - 1, day);
	const currentDate = Date.UTC(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);

	const millisecondsInDay = 24 * 60 * 60 * 1000;
	return (expirationDate - currentDate) / millisecondsInDay;
}

function getDayWord(days: number): string {
	const lastTwoDigits = days % 100;
	const lastDigit = days % 10;

	if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'дней';
	if (lastDigit === 1) return 'день';
	if (lastDigit >= 2 && lastDigit <= 4) return 'дня';
	return 'дней';
}

export function getExpirationMessage(daysRemaining: number): string {
	if (daysRemaining < 0) {
		return 'Срок подписки истёк';
	}

	if (daysRemaining === 0) {
		return 'Срок подписки заканчивается сегодня';
	}

	return `До окончания подписки осталось: ${daysRemaining} ${getDayWord(daysRemaining)}`;
}
