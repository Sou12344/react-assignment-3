import { useMemo, useState } from "react";
import { initialEmployees } from "./data/employeeData";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const departments = useMemo(() => {
    const uniqueDepts = new Set(
      employees.map((emp) => emp.department).filter(Boolean)
    );
    return Array.from(uniqueDepts).sort();
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return employees.filter((emp) => {
      const matchesDepartment =
        selectedDepartment === "All" || emp.department === selectedDepartment;

      if (!matchesDepartment) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableFields = [
        emp.name,
        emp.employeeId,
        emp.department,
        emp.gender,
        emp.phone,
        emp.localAddress,
        emp.permanentAddress,
      ];

      return searchableFields.some((field) =>
        String(field || "")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [employees, searchQuery, selectedDepartment]);

  const handleToggleForm = () => {
    if (isFormOpen) {
      setIsFormOpen(false);
      setEditingEmployee(null);
    } else {
      setEditingEmployee(null);
      setIsFormOpen(true);
    }
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingEmployee(null);
  };

  const handleSaveEmployee = (employeeData) => {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingEmployee.id ? { ...emp, ...employeeData } : emp
        )
      );
      setEditingEmployee(null);
      setIsFormOpen(false);
    } else {
      const nextId =
        employees.length > 0
          ? Math.max(...employees.map((emp) => Number(emp.id) || 0)) + 1
          : 1;

      setEmployees((prev) => [{ id: nextId, ...employeeData }, ...prev]);
      setIsFormOpen(false);
    }
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleDeleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    if (editingEmployee?.id === id) {
      setEditingEmployee(null);
      setIsFormOpen(false);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedDepartment("All");
  };

  return (
    <div className="app-container">
      <Header
        totalCount={employees.length}
        filteredCount={filteredEmployees.length}
        isFormOpen={isFormOpen}
        onToggleForm={handleToggleForm}
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        departments={departments}
        onResetFilters={handleResetFilters}
      />

      {isFormOpen && (
        <EmployeeForm
          editingEmployee={editingEmployee}
          onSaveEmployee={handleSaveEmployee}
          onCancel={handleCancelForm}
        />
      )}

      <EmployeeList
        employees={filteredEmployees}
        onEditEmployee={handleEditEmployee}
        onDeleteEmployee={handleDeleteEmployee}
      />
    </div>
  );
}

export default App;