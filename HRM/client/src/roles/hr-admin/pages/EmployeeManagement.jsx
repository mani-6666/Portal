import React, { useState, useMemo, useEffect } from 'react';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeModal from '../components/EmployeeModal';
import EmployeeDetailModal from '../components/EmployeeDetailModal';
import DeleteModal from '../components/DeleteModal';
import useLocalData from '../hooks/useLocalData';

const DEPARTMENTS = ['All Departments', 'Engineering', 'Product', 'Design', 'HR', 'Marketing', 'Sales'];
const STATUS_OPTIONS = ['All Status', 'Active', 'Inactive', 'On Leave'];

export default function EmployeeManagement(){
  const { data, addEmployee, updateEmployee, deleteEmployee } = useLocalData();
  const [empList, setEmpList] = useState(data.employees);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);

  // Filter employees based on search and filters
  const filteredEmployees = useMemo(() => {
    return empList.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           emp.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDept = selectedDepartment === 'All Departments' || emp.department === selectedDepartment;
      const matchesStatus = selectedStatus === 'All Status' || emp.status === selectedStatus;
      
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [empList, searchTerm, selectedDepartment, selectedStatus]);

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const handleEditEmployee = (emp) => {
    setEditingEmployee(emp);
    setShowModal(true);
  };

  const handleViewEmployee = (emp) => {
    setViewingEmployee(emp);
    setShowDetailModal(true);
  };

  const handleDeleteClick = (emp) => {
    setDeletingEmployee(emp);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (deletingEmployee) {
      deleteEmployee(deletingEmployee.id);
      setEmpList(data.employees.filter(e => e.id !== deletingEmployee.id));
      setShowDeleteModal(false);
      setDeletingEmployee(null);
    }
  };

  const handleSaveEmployee = (formData, originalEmp) => {
    if (originalEmp) {
      // Edit existing
      updateEmployee(originalEmp.id, { ...formData, salary: Number(formData.salary) });
    } else {
      // Add new
      const newEmp = {
        ...formData,
        salary: Number(formData.salary),
        status: 'Active',
        joinDate: new Date().toISOString().split('T')[0]
      };
      addEmployee(newEmp);
      setEmpList(data.employees.concat(newEmp));
    }
    setShowModal(false);
    setEditingEmployee(null);
  };

  useEffect(() => {
    setEmpList(data.employees);
  }, [data.employees]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Management</h1>
          <p className="text-gray-600 mt-1">Manage all employees in your organization.</p>
        </div>
        <button
          onClick={handleAddEmployee}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add Employee
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-64">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {DEPARTMENTS.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {STATUS_OPTIONS.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          <div className="ml-auto text-sm text-gray-600 font-medium">
            {filteredEmployees.length} results
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <EmployeeTable
          rows={filteredEmployees}
          onEdit={handleEditEmployee}
          onView={handleViewEmployee}
          onDelete={handleDeleteClick}
        />
      </div>

      {/* Modals */}
      <EmployeeModal
        isOpen={showModal}
        employee={editingEmployee}
        onClose={() => {
          setShowModal(false);
          setEditingEmployee(null);
        }}
        onSave={handleSaveEmployee}
      />

      <EmployeeDetailModal
        isOpen={showDetailModal}
        employee={viewingEmployee}
        onClose={() => {
          setShowDetailModal(false);
          setViewingEmployee(null);
        }}
      />

      <DeleteModal
        isOpen={showDeleteModal}
        itemName={deletingEmployee?.name}
        itemType="employee"
        onClose={() => {
          setShowDeleteModal(false);
          setDeletingEmployee(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
