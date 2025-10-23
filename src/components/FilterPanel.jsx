import { useState } from 'react';

const FilterPanel = ({ filters, filterOptions, onFiltersChange, onResetFilters, filteredCount, totalCount }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleFilterChange = (filterType, value) => {
    console.log('FilterPanel: handleFilterChange called with:', filterType, value);
    onFiltersChange({ [filterType]: value });
  };

  const handleResetFilters = () => {
    console.log('FilterPanel: Resetting all filters');
    onResetFilters();
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <div className="flex items-center gap-4">
          <button
            onClick={handleResetFilters}
            className="btn-secondary"
            style={{
              fontSize: '0.875rem',
              padding: '0.25rem 0.75rem'
            }}
          >
            Reset All
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              padding: '0.25rem',
              color: '#6b7280',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#374151'}
            onMouseOut={(e) => e.target.style.color = '#6b7280'}
            aria-label={isExpanded ? 'Collapse filters' : 'Expand filters'}
          >
            <svg
              style={{
                width: '1.25rem',
                height: '1.25rem',
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease'
              }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className={`filter-grid ${!isExpanded ? 'collapsed' : ''}`}>
        {/* Gender Filter */}
        <div className="filter-group">
          <label className="filter-label">
            Gender
          </label>
          <select
            value={filters.gender}
            onChange={(e) => {
              console.log('Gender filter changed to:', e.target.value);
              handleFilterChange('gender', e.target.value);
            }}
            className="input-field"
          >
            <option value="all">All Genders</option>
            {filterOptions.genders.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
        </div>

        {/* Workout Type Filter */}
        <div className="filter-group">
          <label className="filter-label">
            Workout Type
          </label>
          <select
            value={filters.workoutType}
            onChange={(e) => {
              console.log('Workout type filter changed to:', e.target.value);
              handleFilterChange('workoutType', e.target.value);
            }}
            className="input-field"
          >
            <option value="all">All Types</option>
            {filterOptions.workoutTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Experience Level Filter */}
        <div className="filter-group">
          <label className="filter-label">
            Experience Level
          </label>
          <select
            value={filters.experienceLevel}
            onChange={(e) => {
              console.log('Experience level filter changed to:', e.target.value);
              handleFilterChange('experienceLevel', e.target.value);
            }}
            className="input-field"
          >
            <option value="all">All Levels</option>
            {filterOptions.experienceLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters Summary */}
      <div className="active-filters">
        <div className="flex flex-wrap gap-2 items-center">
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            Active filters:
          </span>
          {filters.gender !== 'all' && (
            <span className="filter-tag">
              Gender: {filters.gender}
            </span>
          )}
          {filters.workoutType !== 'all' && (
            <span className="filter-tag">
              Type: {filters.workoutType}
            </span>
          )}
          {filters.experienceLevel !== 'all' && (
            <span className="filter-tag">
              Level: {filters.experienceLevel}
            </span>
          )}
          {filters.gender === 'all' && filters.workoutType === 'all' && filters.experienceLevel === 'all' && (
            <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              No filters applied
            </span>
          )}
          <span style={{ 
            fontSize: '0.875rem', 
            color: '#6b7280', 
            marginLeft: 'auto',
            fontWeight: '500'
          }}>
            Showing {filteredCount} of {totalCount} records
          </span>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;