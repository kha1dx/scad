import React from 'react';
import { FormGroup } from '../../../../styles/components';
import { FilterBar, SearchInput, StatusFilter } from '../../../../styles/components/CompaniesList';

const SearchFilters = ({ 
  searchQuery, 
  setSearchQuery, 
  industryFilter, 
  setIndustryFilter, 
  statusFilter, 
  setStatusFilter,
  uniqueIndustries 
}) => {
  return (
    <FilterBar>
      <FormGroup style={{ flex: 2 }}>
        <SearchInput 
          type="text" 
          placeholder="Search companies by name or email..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </FormGroup>
      
      <FormGroup style={{ flex: 1 }}>
        <StatusFilter
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
        >
          <option value="all">All Industries</option>
          {uniqueIndustries.map(industry => (
            <option key={industry} value={industry}>{industry}</option>
          ))}
        </StatusFilter>
      </FormGroup>
      
      <FormGroup style={{ flex: 1 }}>
        <StatusFilter
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </StatusFilter>
      </FormGroup>
    </FilterBar>
  );
};

export default SearchFilters;
