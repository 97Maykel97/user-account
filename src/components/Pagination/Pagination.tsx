import styles from './Pagination.module.scss';

interface IPaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

function Pagination({
	currentPage,
	totalPages,
	onPageChange,
}: IPaginationProps) {
	if (totalPages <= 1) {
		return null;
	}

	return (
		<div className={styles.pagination}>
			<button
				type='button'
				disabled={currentPage === 1}
				onClick={() => onPageChange(currentPage - 1)}
			>
				Назад
			</button>

			<span>
				Страница {currentPage} из {totalPages}
			</span>

			<button
				type='button'
				disabled={currentPage === totalPages}
				onClick={() => onPageChange(currentPage + 1)}
			>
				Вперёд
			</button>
		</div>
	);
}

export default Pagination;
