import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  // Edit and Trash2 removed — edit/delete not supported in this frontend
  User,
  Mail,
  Phone,
  Calendar,
  Eye,
} from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import Table from "../components/Table";
import Modal from "../components/Modal";
import Input from "../components/Input";
import Toast from "../components/Toast";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getUserReservations,
} from "../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [userReservations, setUserReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReservationsModalOpen, setIsReservationsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      if (response.data?.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error("Error loading users:", error);
      showToast("error", "Error al cargar los usuarios");
    } finally {
      setLoading(false);
    }
  };

  const loadUserReservations = async (userId) => {
    try {
      const response = await getUserReservations(userId);
      if (response.data?.success) {
        setUserReservations(response.data.data);
      }
    } catch (error) {
      console.error("Error loading user reservations:", error);
      showToast("error", "Error al cargar las reservas del usuario");
    }
  };

  const handleCreateUser = async () => {
    try {
      const response = await createUser(formData);
      if (response.data?.success) {
        showToast("success", "Usuario creado exitosamente");
        setIsModalOpen(false);
        resetForm();
        loadUsers();
      }
    } catch (error) {
      console.error("Error creating user:", error);
      showToast("error", "Error al crear el usuario");
    }
  };

  const handleUpdateUser = async () => {
    try {
      const response = await updateUser(editingUser.id, formData);
      if (response.data?.success) {
        showToast("success", "Usuario actualizado exitosamente");
        setIsModalOpen(false);
        setEditingUser(null);
        resetForm();
        loadUsers();
      }
    } catch (error) {
      console.error("Error updating user:", error);
      showToast("error", "Error al actualizar el usuario");
    }
  };

  // Deleting users is not available in this frontend (API not enabled for deletes).

  // Editing users is not available on this frontend; users can only be created or have their
  // reservations viewed. The edit flow was removed to match backend capabilities.

  const handleNewUserClick = () => {
    setEditingUser(null);
    resetForm();
    setIsModalOpen(true);
  };

  const handleViewReservationsClick = async (user) => {
    setSelectedUser(user);
    await loadUserReservations(user.id);
    setIsReservationsModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
    });
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const columns = [
    {
      key: "id",
      header: "ID",
      render: (user) => (
        <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
          #{user.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Usuario",
      render: (user) => (
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-full">
            <User className="h-5 w-5 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {user.name}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (user) => (
        <div className="flex items-center space-x-2">
          <Mail className="h-4 w-4 text-gray-400" />
          <span className="text-sm">{user.email}</span>
        </div>
      ),
    },
    {
      key: "phone",
      header: "Teléfono",
      render: (user) => (
        <div className="flex items-center space-x-2">
          <Phone className="h-4 w-4 text-gray-400" />
          <span className="text-sm">{user.phone || "No especificado"}</span>
        </div>
      ),
    },
    {
      key: "createdAt",
      header: "Fecha de Registro",
      render: (user) => (
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span className="text-sm">
            {new Date(user.createdAt).toLocaleDateString()}
          </span>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      render: (user) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewReservationsClick(user)}
            className="p-1 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
            title="Ver Reservas"
          >
            <Eye className="h-4 w-4" />
          </button>
          {/* Edit removed: not supported by backend */}
          {/* Delete removed: not supported by backend */}
        </div>
      ),
    },
  ];

  // Client-side filtering for users search (id, name, email, phone)
  const filteredUsers = users.filter((u) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      String(u.id || "").toLowerCase().includes(q) ||
      String(u.name || "").toLowerCase().includes(q) ||
      String(u.email || "").toLowerCase().includes(q) ||
      String(u.phone || "").toLowerCase().includes(q)
    );
  });

  const reservationColumns = [
    {
      key: "id",
      header: "ID Reserva",
      render: (reservation) => (
        <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
          #{reservation.id}
        </span>
      ),
    },
    {
      key: "movieId",
      header: "Película",
      render: (reservation) => (
        <span className="font-medium text-gray-900 dark:text-white">
          Película {reservation.movieId}
        </span>
      ),
    },
    {
      key: "totalAmount",
      header: "Total",
      render: (reservation) => (
        <span className="font-medium text-green-600 dark:text-green-400">
          ${reservation.totalAmount}
        </span>
      ),
    },
    {
      key: "status",
      header: "Estado",
      render: (reservation) => (
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            reservation.status === "CONFIRMED"
              ? "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400"
              : reservation.status === "PENDING"
              ? "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400"
              : "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400"
          }`}
        >
          {reservation.status}
        </span>
      ),
    },
    {
      key: "reservationDate",
      header: "Fecha",
      render: (reservation) => (
        <span className="text-sm">
          {new Date(reservation.reservationDate).toLocaleDateString()}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestión de Usuarios
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Administra los usuarios registrados en el sistema
          </p>
        </div>
        <Button onClick={handleNewUserClick}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Usuario
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Buscar usuarios..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button onClick={() => loadUsers()}>
            <Search className="mr-2 h-4 w-4" />
            Buscar
          </Button>
        </div>
      </Card>

      {/* Users Table */}
      <Table
        columns={columns}
        data={filteredUsers}
        loading={loading}
        onRowClick={(user) => handleViewReservationsClick(user)}
      />

      {/* User Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingUser(null);
          resetForm();
        }}
        title={editingUser ? "Editar Usuario" : "Nuevo Usuario"}
      >
        <div className="space-y-4">
          <Input
            label="Nombre Completo"
            name="name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <Input
            label="Teléfono"
            name="phone"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            placeholder="Opcional"
          />
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                setEditingUser(null);
                resetForm();
              }}
            >
              Cancelar
            </Button>
            <Button
              onClick={editingUser ? handleUpdateUser : handleCreateUser}
            >
              {editingUser ? "Actualizar" : "Crear"} Usuario
            </Button>
          </div>
        </div>
      </Modal>

      {/* User Reservations Modal */}
      <Modal
        isOpen={isReservationsModalOpen}
        onClose={() => {
          setIsReservationsModalOpen(false);
          setSelectedUser(null);
          setUserReservations([]);
        }}
        title={`Reservas de ${selectedUser?.name}`}
        size="lg"
      >
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Usuario:</strong> {selectedUser?.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Email:</strong> {selectedUser?.email}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Total de Reservas:</strong> {userReservations.length}
            </p>
          </div>
          
          {userReservations.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    {reservationColumns.map((column, index) => (
                      <th
                        key={index}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                      >
                        {column.header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {userReservations.map((reservation, index) => (
                    <tr key={index}>
                      {reservationColumns.map((column, colIndex) => (
                        <td
                          key={colIndex}
                          className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100"
                        >
                          {column.render(reservation)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">
                Este usuario no tiene reservas registradas.
              </p>
            </div>
          )}
          
          <div className="flex justify-end">
            <Button
              variant="outline"
              onClick={() => {
                setIsReservationsModalOpen(false);
                setSelectedUser(null);
                setUserReservations([]);
              }}
            >
              Cerrar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Toast */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Users;
