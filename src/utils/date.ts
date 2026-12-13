// Преобразует дату из ГГГГ-ММ-ДД в ДД.ММ.ГГГГ для отображения.
export function formatDate(date: string): string {
	return date.split('-').reverse().join('.');
}
