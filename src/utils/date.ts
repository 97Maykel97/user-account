const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;
const russianPlurals = new Intl.PluralRules('ru');
const dayWords: Partial<Record<Intl.LDMLPluralRule, string>> = {
	one: 'день',
	few: 'дня',
	many: 'дней',
};

export function formatDate(date: string): string {
	return date.split('-').reverse().join('.');
}

export function getDaysRemaining(expiresAt: string, today = new Date()): number {
	const [year, month, day] = expiresAt.split('-').map(Number);

	const expirationDate = Date.UTC(year, month - 1, day);
	const currentDate = Date.UTC(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);

	return (expirationDate - currentDate) / MILLISECONDS_PER_DAY;
}

function getDayWord(days: number): string {
	return dayWords[russianPlurals.select(days)] ?? 'дней';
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
