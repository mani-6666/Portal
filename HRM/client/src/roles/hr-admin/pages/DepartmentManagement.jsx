import React, { useState } from 'react';
import useLocalData from '../hooks/useLocalData';
import DepartmentCard from '../components/DepartmentCard';
import DepartmentTable from '../components/DepartmentTable';
import DepartmentModal from '../components/DepartmentModal';
import DeleteModal from '../components/DeleteModal';

const MANAGERS = [
  'Robert Brown',
  'Jane Smith',
  'Michael Johnson',
  'Emily Davis',
  'Sarah Wilson',
  'Lisa Anderson'
];

export default function DepartmentManagement() {
  const { data, addDepartment, updateDepartment, deleteDepartment } = useLocalData();
  const [selectedDept, setSelectedDept] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingDept, setEditingDept] = useState(null);

  const handleAddDepartment = () => {
    setEditingDept(null);
    setShowModal(true);
  };

  const handleEditDepartment = (dept) => {
    setEditingDept(dept);
    setSelectedDept(dept.id);
    setShowModal(true);
  };

  const handleDeleteClick = (dept) => {
    setEditingDept(dept);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (editingDept) {
      // persist delete
      deleteDepartment(editingDept.id);
      setShowDeleteModal(false);
      setEditingDept(null);
      if (selectedDept === editingDept.id) {
        setSelectedDept(null);
      }
    }
  };

  const handleSaveDepartment = (formData, originalDept) => {
    if (originalDept) {
      // Edit existing
      updateDepartment(originalDept.id, { ...formData, budget: Number(formData.budget) });
    } else {
      // Add new
      const newDept = { ...formData, budget: Number(formData.budget), employeeCount: 0 };
      addDepartment(newDept);
    }
    setShowModal(false);
    setEditingDept(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Department Management</h1>
          <p className="text-gray-600 mt-1">Manage all departments in your organization</p>
        </div>
        <button
          onClick={handleAddDepartment}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add Department
        </button>
      </div>

      {/* Department Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.departments.map((dept) => (
          <DepartmentCard
            key={dept.id}
            department={dept}
            isSelected={selectedDept === dept.id}
            onEdit={handleEditDepartment}
            onDelete={handleDeleteClick}
          />
        ))}
      </div>

      {/* Department Table */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">All Departments</h2>
        <DepartmentTable
          departments={data.departments}
          onEdit={handleEditDepartment}
          onDelete={handleDeleteClick}
        />
      </div>

      {/* Modals */}
      <DepartmentModal
        isOpen={showModal}
        department={editingDept}
        managers={MANAGERS}
        onClose={() => {
          setShowModal(false);
          setEditingDept(null);
        }}
        onSave={handleSaveDepartment}
      />

      <DeleteModal
        isOpen={showDeleteModal}
        itemName={editingDept?.name}
        itemType="department"
        onClose={() => {
          setShowDeleteModal(false);
          setEditingDept(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
