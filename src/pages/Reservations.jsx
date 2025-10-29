import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Eye,
  Calendar,
  User,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import Table from "../components/Table";
import Modal from "../components/Modal";
import Input from "../components/Input";
import Select from "../components/Select";
import Toast from "../components/Toast";
import {
  getReservations,
  createReservation,
  // updateReservation and deleteReservation removed — editing/deleting reservations not supported
  cancelReservation,
  getUsers,
  getSchedules,
  processPayment,
} from "../services/api";

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [users, setUsers] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    userId: "",
    scheduleId: "",
    movieId: "",
    totalAmount: "",
    seatIds: [],
  });
  const [paymentData, setPaymentData] = useState({
    paymentMethod: "",
    amount: "",
  });
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    loadReservations();
    loadUsers();
    loadSchedules();
  }, []);

  const loadReservations = async () => {
    try {
      setLoading(true);
      const response = await getReservations();
      if (response.data?.success) {
        setReservations(response.data.data);
      }
    } catch (error) {
      console.error("Error loading reservations:", error);
      showToast("error", "Error al cargar las reservas");
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await getUsers();
      if (response.data?.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  const loadSchedules = async () => {
    try {
      const response = await getSchedules();
      if (response.data?.success) {
        setSchedules(response.data.data);
      }
    } catch (error) {
      console.error("Error loading schedules:", error);
    }
  };

  const handleCreateReservation = async () => {
    try {
      const response = await createReservation(formData);
      if (response.data?.success) {
        showToast("success", "Reserva creada exitosamente");
        // If backend returns the created reservation object, add it optimistically so
        // it appears immediately in the UI for demo purposes. Otherwise reload list.
        const created = response.data.data;
        if (created) {
          setReservations((prev) => [created, ...prev]);
        } else {
          await loadReservations();
        }
        setIsModalOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error("Error creating reservation:", error);
      showToast("error", "Error al crear la reserva");
    }
  };

  // Editing and deleting reservations from the frontend is not supported. Only creating and
  // status changes (cancel/confirm) and payments are available.

  const handleCancelReservation = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres cancelar esta reserva?")) {
      return;
    }

    try {
      const response = await cancelReservation(id);
      if (response.data?.success) {
        showToast("success", "Reserva cancelada exitosamente");
        loadReservations();
      }
    } catch (error) {
      console.error("Error canceling reservation:", error);
      showToast("error", "Error al cancelar la reserva");
    }
  };

  const handleProcessPayment = async () => {
    if (!selectedReservation) {
      showToast("error", "No hay reserva seleccionada para procesar el pago");
      return;
    }

    const amountValue = parseFloat(paymentData.amount);
    if (!paymentData.paymentMethod || isNaN(amountValue)) {
      showToast("error", "Seleccione método de pago y monto válido");
      return;
    }

    // Build a tolerant payload: include both camelCase and snake_case keys
    const payload = {
      // camelCase (current frontend convention)
      reservationId: selectedReservation.id,
      amount: amountValue,
      paymentMethod: paymentData.paymentMethod,
      // snake_case (backend may expect these)
      reservation_id: selectedReservation.id,
      payment_method: paymentData.paymentMethod,
      total_amount: amountValue,
    };

    console.log("Procesando pago - payload:", payload);
    setIsProcessingPayment(true);
    try {
  const response = await processPayment(payload);
      console.log("processPayment response:", response);
      if (response.data?.success) {
        showToast("success", "Pago procesado exitosamente");
        setIsPaymentModalOpen(false);
        setSelectedReservation(null);
        setPaymentData({ paymentMethod: "", amount: "" });
        loadReservations();
      } else {
        // server responded but marked as failure
        const serverMsg = response.data?.message || JSON.stringify(response.data);
        console.error("Payment failed - server response:", response.data);
        showToast("error", `Error al procesar el pago: ${serverMsg}`);
      }
    } catch (error) {
      console.error("Error processing payment:", error);
      // Try to extract useful info from axios error
      const serverMsg = error?.response?.data?.message || error?.response?.data || error?.message;
      showToast("error", `Error al procesar el pago: ${serverMsg}`);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  // Edit via modal removed — frontend cannot edit existing reservations.

  const handleNewReservationClick = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handlePaymentClick = (reservation) => {
    setSelectedReservation(reservation);
    setPaymentData({
      paymentMethod: "",
      amount: reservation.totalAmount || "",
    });
    setIsPaymentModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      userId: "",
      scheduleId: "",
      movieId: "",
      totalAmount: "",
      seatIds: [],
    });
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400";
      case "CONFIRMED":
        return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400";
      case "CANCELLED":
        return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400";
      case "EXPIRED":
        return "bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400";
      default:
        return "bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "PENDING":
        return <Clock className="h-4 w-4" />;
      case "CONFIRMED":
        return <CheckCircle className="h-4 w-4" />;
      case "CANCELLED":
        return <XCircle className="h-4 w-4" />;
      case "EXPIRED":
        return <Clock className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const columns = [
    {
      key: "id",
      header: "ID",
      render: (reservation) => (
        <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
          #{reservation.id}
        </span>
      ),
    },
    {
      key: "user",
      header: "Usuario",
      render: (reservation) => {
        const user = users.find((u) => u.id === reservation.userId);
        return (
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-gray-400" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {user?.name || `Usuario ${reservation.userId}`}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user?.email || "Email no disponible"}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      key: "movie",
      header: "Película",
      render: (reservation) => {
        const schedule = schedules.find((s) => s.id === reservation.scheduleId);
        return (
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              Película {reservation.movieId}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {schedule ? new Date(schedule.showTime).toLocaleString() : "Horario no disponible"}
            </p>
          </div>
        );
      },
    },
    {
      key: "totalAmount",
      header: "Total",
      render: (reservation) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-4 w-4 text-gray-400" />
          <span className="font-medium">${reservation.totalAmount}</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Estado",
      render: (reservation) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(reservation.status)}
          <span
            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(reservation.status)}`}
          >
            {reservation.status}
          </span>
        </div>
      ),
    },
    {
      key: "reservationDate",
      header: "Fecha de Reserva",
      render: (reservation) => (
        <div className="flex items-center space-x-1">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span className="text-sm">
            {new Date(reservation.reservationDate).toLocaleDateString()}
          </span>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      render: (reservation) => (
        <div className="flex space-x-2">
          {reservation.status === "PENDING" && (
            <button
              onClick={(e) => { e.stopPropagation(); handlePaymentClick(reservation); }}
              className="p-1 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
              title="Procesar Pago"
            >
              <DollarSign className="h-4 w-4" />
            </button>
          )}
          {reservation.status === "PENDING" && (
            <button
              onClick={(e) => { e.stopPropagation(); handleCancelReservation(reservation.id); }}
              className="p-1 text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300"
              title="Cancelar Reserva"
            >
              <XCircle className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestión de Reservas
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Administra las reservas y pagos del cine
          </p>
        </div>
        <Button onClick={handleNewReservationClick}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Reserva
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Buscar reservas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button onClick={() => loadReservations()}>
            <Search className="mr-2 h-4 w-4" />
            Buscar
          </Button>
        </div>
      </Card>

      {/* Reservations Table */}
      {/* Client-side filtering to make search work in the demo */}
      {(() => {
        const q = searchQuery.trim().toLowerCase();
        const filteredReservations = reservations.filter((r) => {
          if (!q) return true;
          return (
            String(r.id || "").toLowerCase().includes(q) ||
            String(r.movieId || "").toLowerCase().includes(q) ||
            String(r.userId || "").toLowerCase().includes(q) ||
            String(r.status || "").toLowerCase().includes(q)
          );
        });
        return (
          <Table columns={columns} data={filteredReservations} loading={loading} />
        );
      })()}

      {/* Reservation Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title="Nueva Reserva"
        size="lg"
      >
        <div className="space-y-4">
          <Select
            label="Usuario"
            name="userId"
            value={formData.userId}
            onChange={(e) =>
              setFormData({ ...formData, userId: e.target.value })
            }
            options={users.map((user) => ({
              value: user.id,
              label: `${user.name} (${user.email})`,
            }))}
            required
          />
          <Select
            label="Horario"
            name="scheduleId"
            value={formData.scheduleId}
            onChange={(e) => {
              const schedule = schedules.find((s) => s.id === parseInt(e.target.value));
              setFormData({
                ...formData,
                scheduleId: e.target.value,
                movieId: schedule?.movieId || "",
              });
            }}
            options={schedules.map((schedule) => ({
              value: schedule.id,
              label: `Película ${schedule.movieId} - ${new Date(schedule.showTime).toLocaleString()}`,
            }))}
            required
          />
          <Input
            label="ID de Película"
            name="movieId"
            value={formData.movieId}
            onChange={(e) =>
              setFormData({ ...formData, movieId: e.target.value })
            }
            required
          />
          <Input
            label="Total"
            name="totalAmount"
            type="number"
            step="0.01"
            value={formData.totalAmount}
            onChange={(e) =>
              setFormData({ ...formData, totalAmount: e.target.value })
            }
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              IDs de Asientos (separados por comas)
            </label>
            <input
              name="seatIds"
              value={formData.seatIds.join(", ")}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seatIds: e.target.value.split(",").map((id) => parseInt(id.trim())).filter((id) => !isNaN(id)),
                })
              }
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-gray-100"
              placeholder="1, 2, 3, 4"
            />
          </div>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
            >
              Cancelar
            </Button>
            <Button onClick={handleCreateReservation}>
              Crear Reserva
            </Button>
          </div>
        </div>
      </Modal>

      {/* Payment Modal */}
      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => {
                  setIsPaymentModalOpen(false);
                  setSelectedReservation(null);
                  setPaymentData({ paymentMethod: "", amount: "" });
        }}
        title="Procesar Pago"
      >
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Reserva ID:</strong> #{selectedReservation?.id}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Usuario:</strong> {users.find((u) => u.id === selectedReservation?.userId)?.name || "N/A"}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Total:</strong> ${selectedReservation?.totalAmount}
            </p>
          </div>
          <Select
            label="Método de Pago"
            name="paymentMethod"
            value={paymentData.paymentMethod}
            onChange={(e) =>
              setPaymentData({ ...paymentData, paymentMethod: e.target.value })
            }
            options={[
              { value: "credit_card", label: "Tarjeta de Crédito" },
              { value: "debit_card", label: "Tarjeta de Débito" },
              { value: "cash", label: "Efectivo" },
              { value: "bank_transfer", label: "Transferencia Bancaria" },
            ]}
            required
          />
          <Input
            label="Monto"
            name="amount"
            type="number"
            step="0.01"
            value={paymentData.amount}
            onChange={(e) =>
              setPaymentData({ ...paymentData, amount: e.target.value })
            }
            required
          />

          {/* No card details required in modal — backend handles payment flow */}
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsPaymentModalOpen(false);
                setSelectedReservation(null);
                setPaymentData({ paymentMethod: "", amount: "" });
              }}
            >
              Cancelar
            </Button>
            <Button onClick={handleProcessPayment} disabled={isProcessingPayment}>
              {isProcessingPayment ? "Procesando..." : "Procesar Pago"}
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

export default Reservations;
