function Header({ totalCount, filteredCount, isFormOpen, onToggleForm }) {
  const isFiltered = filteredCount !== totalCount;

  return (
    <header className="directory-header">
      <div>
        <h1>Employee Directory</h1>
        <p className="subtitle">
          Manage employee records, departments, search, and filters
        </p>
      </div>

      <div className="header-actions">
        <div className="count-badge" aria-live="polite">
          Total Employees: <strong>{totalCount}</strong>
          {isFiltered && (
            <span className="filtered-note"> (Showing {filteredCount})</span>
          )}
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onToggleForm}
        >
          {isFormOpen ? "Close Form" : "+ Add Employee"}
        </button>
      </div>
    </header>
  );
}

export default Header;