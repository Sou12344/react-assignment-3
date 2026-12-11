import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, onEditEmployee, onDeleteEmployee, onResetFilters }) {
  if (employees.length === 0) {
    return (
      <section className="empty-state">
        <h3>No matching employees found</h3>
        <p>Try adjusting your search text or department filter.</p>
        <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
          Clear Filters
        </button>
      </section>
    );
  }

  return (
    <section className="employee-grid" aria-label="Employee List">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onEdit={onEditEmployee}
          onDelete={onDeleteEmployee}
        />
      ))}
    </section>
  );
}

export default EmployeeList;