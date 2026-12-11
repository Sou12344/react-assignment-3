import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  employeeId: "",
  department: "",
  gender: "Male",
  phone: "",
  localAddress: "",
  permanentAddress: "",
};

const departmentOptions = [
  "Crop Production",
  "Dairy & Livestock",
  "Irrigation & Soil",
  "Supply & Logistics",
  "Administration",
];

function EmployeeFrom({ editingEmployee, onSaveEmployee, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        name: editingEmployee.name || "",
        employeeId: editingEmployee.employeeId || "",
        department: editingEmployee.department || "",
        gender: editingEmployee.gender || "Male",
        phone: editingEmployee.phone || "",
        localAddress: editingEmployee.localAddress || "",
        permanentAddress: editingEmployee.permanentAddress || "",
      });
      setError("");
    } else {
      setFormData(emptyForm);
      setError("");
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmpId = formData.employeeId.trim();
    const trimmedDept = formData.department.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedLocal = formData.localAddress.trim();
    const trimmedPermanent = formData.permanentAddress.trim();

    if (
      !trimmedName ||
      !trimmedEmpId ||
      !trimmedDept ||
      !trimmedPhone ||
      !trimmedLocal ||
      !trimmedPermanent
    ) {
      setError("Please fill out all required employee fields.");
      return;
    }

    setError("");
    onSaveEmployee({
      ...formData,
      name: trimmedName,
      employeeId: trimmedEmpId,
      department: trimmedDept,
      phone: trimmedPhone,
      localAddress: trimmedLocal,
      permanentAddress: trimmedPermanent,
    });

    if (!editingEmployee) {
      setFormData(emptyForm);
    }
  };

  return (
    <section className="form-card" aria-label="Employee Form">
      <div className="form-header">
        <h2>{editingEmployee ? "Edit Employee Details" : "Add New Employee"}</h2>
        <button type="button" className="btn-close" onClick={onCancel}>
          ✕
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}

      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Subhajit Mondal"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="employeeId">Employee ID *</label>
            <input
              id="employeeId"
              name="employeeId"
              type="text"
              placeholder="e.g. EMP-105"
              value={formData.employeeId}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="department">Department Name *</label>
            <input
              id="department"
              name="department"
              list="department-suggestions"
              placeholder="Select or type department"
              value={formData.department}
              onChange={handleChange}
            />
            <datalist id="department-suggestions">
              {departmentOptions.map((dept) => (
                <option key={dept} value={dept} />
              ))}
            </datalist>
          </div>

          <div className="form-field">
            <label htmlFor="gender">Gender *</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="e.g. 9830011223"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="localAddress">Local Address *</label>
            <input
              id="localAddress"
              name="localAddress"
              type="text"
              placeholder="Current / local address"
              value={formData.localAddress}
              onChange={handleChange}
            />
          </div>

          <div className="form-field full-width">
            <label htmlFor="permanentAddress">Permanent Address *</label>
            <input
              id="permanentAddress"
              name="permanentAddress"
              type="text"
              placeholder="Permanent home address"
              value={formData.permanentAddress}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingEmployee ? "Update Employee" : "Save Employee"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default EmployeeFrom;