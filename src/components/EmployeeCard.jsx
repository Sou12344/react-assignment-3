function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <article className="employee-card">
      <div className="card-top">
        <div>
          <span className="emp-id-badge">{employee.employeeId}</span>
          <h3 className="emp-name">{employee.name}</h3>
        </div>
        <span className="dept-tag">{employee.department}</span>
      </div>

      <div className="emp-details">
        <p>
          <strong>Gender:</strong> {employee.gender}
        </p>
        <p>
          <strong>Phone:</strong> {employee.phone}
        </p>
        <p>
          <strong>Local Address:</strong> {employee.localAddress}
        </p>
        <p>
          <strong>Permanent Address:</strong> {employee.permanentAddress}
        </p>
      </div>

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-edit"
          onClick={() => onEdit(employee)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default EmployeeCard;