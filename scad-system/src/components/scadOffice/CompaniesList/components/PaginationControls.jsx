import React from 'react';
import { Pagination, PageButton } from '../../../../styles/components/CompaniesList';

const PaginationControls = ({ currentPage, totalPages, paginate, nextPage, prevPage }) => {
  if (totalPages <= 1) return null;
  
  return (
    <Pagination>
      <PageButton 
        onClick={prevPage} 
        disabled={currentPage === 1}
      >
        &laquo;
      </PageButton>
      
      {[...Array(totalPages).keys()].map(number => (
        <PageButton
          key={number + 1}
          active={currentPage === number + 1}
          onClick={() => paginate(number + 1)}
        >
          {number + 1}
        </PageButton>
      ))}
      
      <PageButton 
        onClick={nextPage} 
        disabled={currentPage === totalPages}
      >
        &raquo;
      </PageButton>
    </Pagination>
  );
};

export default PaginationControls;
