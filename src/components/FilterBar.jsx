function FilterBar({
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  departments,
  onResetFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" || selectedDepartment !== "All";

  return (
    <section className="filter-bar" aria-label="Search and Filter Employees">
      <div className="filter-group search-group">
        <label htmlFor="search-input">Search Employees</label>
        <input
          id="search-input"
          type="text"
          placeholder="Search by name, ID, department, phone, or address..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="department-filter">Department</label>
        <select
          id="department-filter"
          value={selectedDepartment}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetFilters}
        >
          Reset
        </button>
      )}
    </section>
  );
}

export default FilterBar;