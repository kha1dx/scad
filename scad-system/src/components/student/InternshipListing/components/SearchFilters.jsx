import React from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';
import {
  FiltersContainer,
  FilterRow,
  FilterGroup,
  FilterLabel,
  FilterSelect,
  FilterInput,
  FilterCheckboxGroup,
  FilterCheckbox,
  FilterActions,
  ClearButton
} from '../../../../styles/components/InternshipListing';

const SearchFilters = ({ 
  filters, 
  handleFilterChange, 
  clearFilters,
  uniqueIndustries,
  uniqueLocations
}) => {
  return (
    <FiltersContainer>
      <h3 style={{ 
        color: 'rgba(255, 255, 255, 0.9)', 
        marginBottom: '1.5rem',
        borderBottom: '1px solid rgba(99, 102, 241, 0.3)',
        paddingBottom: '0.75rem'
      }}>
        <FaFilter style={{ marginRight: '0.5rem' }} /> Filter Internships
      </h3>
      
      <FilterRow>
        <FilterGroup>
          <FilterLabel>Industry</FilterLabel>
          <FilterSelect
            name="industry"
            value={filters.industry}
            onChange={handleFilterChange}
          >
            <option value="">All Industries</option>            <option value="Technology">Technology</option>
            <option value="Data Analytics">Data Analytics</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Design">Design</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Retail">Retail</option>
          </FilterSelect>
        </FilterGroup>
        
        <FilterGroup>
          <FilterLabel>Location</FilterLabel>
          <FilterSelect
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
          >
            <option value="">All Locations</option>
            {uniqueLocations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </FilterSelect>
        </FilterGroup>
        
        <FilterGroup>
          <FilterLabel>Duration</FilterLabel>
          <FilterSelect
            name="duration"
            value={filters.duration}
            onChange={handleFilterChange}
          >
            <option value="">Any Duration</option>
            <option value="3">Up to 3 months</option>
            <option value="6">3-6 months</option>
            <option value="7">More than 6 months</option>
          </FilterSelect>
        </FilterGroup>

        <FilterGroup>
          <FilterLabel>Search <FaSearch style={{ fontSize: '0.8rem', marginLeft: '0.25rem' }} /></FilterLabel>
          <FilterInput
            type="text"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search by title or company"
          />
        </FilterGroup>
      </FilterRow>
      
      <FilterCheckboxGroup>
        <FilterCheckbox
          type="checkbox"
          id="paid"
          name="paid"
          checked={filters.paid}
          onChange={handleFilterChange}
        />
        <FilterLabel htmlFor="paid">Paid internships only</FilterLabel>
      </FilterCheckboxGroup>
      
      <FilterActions>
        <ClearButton onClick={clearFilters}>
          Clear Filters
        </ClearButton>
      </FilterActions>
    </FiltersContainer>
  );
};

export default SearchFilters;
