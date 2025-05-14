import React from 'react';
import { FormGroup } from '../../../../styles/components';
import { FilterBar, SearchInput, StatusFilter } from '../../../../styles/components/CompaniesList';

const SearchFilters = ({ 
  searchQuery, 
  setSearchQuery, 
  statusFilter, 
  setStatusFilter, 
  majorFilter, 
  setMajorFilter,
  uniqueMajors 
}) => {
  return (
    <FilterBar>
      <FormGroup style={{ flex: 2 }}>
        <SearchInput 
          type="text" 
          placeholder="Search by title, student name, or company..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </FormGroup>
      
      <FormGroup style={{ flex: 1 }}>
        <StatusFilter
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="flagged">Flagged</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </StatusFilter>
      </FormGroup>
      
      <FormGroup style={{ flex: 1 }}>
        <StatusFilter
          value={majorFilter}
          onChange={(e) => setMajorFilter(e.target.value)}
        >
          <option value="all">All Majors</option>
          {uniqueMajors.map(major => (
            <option key={major} value={major}>{major}</option>
          ))}
        </StatusFilter>
      </FormGroup>
    </FilterBar>
  );
};

export default SearchFilters;
