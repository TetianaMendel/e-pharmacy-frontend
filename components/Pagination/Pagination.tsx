"use client";

import ReactPaginate from "react-paginate";
import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";
import styles from "./Pagination.module.css";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (nextPage: number) => void;
}

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      className={styles.wrapper}
      aria-label="Pagination"
    >
      <button
        type="button"
        className={styles.edgeButton}
        aria-label="First page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(1)}
      >
        <FiChevronsLeft
          className={styles.icon}
          aria-hidden="true"
        />
      </button>

      <ReactPaginate
        pageCount={totalPages}
        pageRangeDisplayed={3}
        marginPagesDisplayed={1}
        onPageChange={({ selected }) =>
          onPageChange(selected + 1)
        }
        forcePage={currentPage - 1}
        disableInitialCallback={true}
        containerClassName={styles.pagination}
        activeClassName={styles.active}
        pageClassName={styles.page}
        pageLinkClassName={styles.pageLink}
        previousClassName={styles.previous}
        previousLinkClassName={styles.navigationLink}
        nextClassName={styles.next}
        nextLinkClassName={styles.navigationLink}
        breakClassName={styles.break}
        breakLinkClassName={styles.breakLink}
        disabledClassName={styles.disabled}
        breakLabel="..."
        nextLabel={
          <FiChevronRight
            className={styles.icon}
            aria-hidden="true"
          />
        }
        previousLabel={
          <FiChevronLeft
            className={styles.icon}
            aria-hidden="true"
          />
        }
        previousAriaLabel="Previous page"
        nextAriaLabel="Next page"
        renderOnZeroPageCount={null}
      />

      <button
        type="button"
        className={styles.edgeButton}
        aria-label="Last page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(totalPages)}
      >
        <FiChevronsRight
          className={styles.icon}
          aria-hidden="true"
        />
      </button>
    </nav>
  );
}