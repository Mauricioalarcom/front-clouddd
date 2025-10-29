import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Eye, Users, Monitor, Search } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import Table from "../components/Table";
import Modal from "../components/Modal";
import Input from "../components/Input";
import Select from "../components/Select";
import Toast from "../components/Toast";
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  getRoomSeats,
  createRoomSeats,
} from "../services/api";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  // tabs removed; only rooms view remains
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [isSeatsModalOpen, setIsSeatsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [toast, setToast] = useState(null);
  const [roomFormData, setRoomFormData] = useState({
    name: "",
    capacity: "",
    screenType: "2D",
    isActive: true,
  });
  const [seatsConfig, setSeatsConfig] = useState({
    rows: 10,
    seatsPerRow: 20,
    seatTypes: {
      regular: 0.7,
      premium: 0.2,
      vip: 0.1,
    },
  });

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      setLoading(true);
      const response = await getRooms();
      if (response.data?.success) {
        // Normalize backend fields (snake_case) to frontend camelCase
        const normalized = response.data.data.map((r) => ({
          ...r,
          // backend may return `screen_type` — normalize to `screenType`
          screenType: r.screenType || r.screen_type || r.screen || "",
          // backend may return is_active
          isActive: r.isActive !== undefined ? r.isActive : r.is_active,
          // ensure id and capacity exist as expected
          id: r.id || r._id || r.room_id,
          capacity: r.capacity || r.seats || r.capacity,
        }));
        setRooms(normalized);
      }
    } catch (error) {
      console.error("Error loading rooms:", error);
      showToast("error", "Error al cargar las salas");
    } finally {
      setLoading(false);
    }
  };

  // movies/schedules removed - no loader required

  const handleCreateRoom = async () => {
    try {
      // Map frontend field names to backend expected payload
      const payload = {
        ...roomFormData,
        screen_type: roomFormData.screenType,
      };
      const response = await createRoom(payload);
      if (response.data?.success) {
        showToast("success", "Sala creada exitosamente");
        setIsRoomModalOpen(false);
        resetRoomForm();
        loadRooms();
      }
    } catch (error) {
      console.error("Error creating room:", error);
      showToast("error", "Error al crear la sala");
    }
  };

  const handleUpdateRoom = async () => {
    try {
      const payload = {
        ...roomFormData,
        screen_type: roomFormData.screenType,
      };
      const response = await updateRoom(editingRoom.id, payload);
      if (response.data?.success) {
        showToast("success", "Sala actualizada exitosamente");
        setIsRoomModalOpen(false);
        setEditingRoom(null);
        resetRoomForm();
        loadRooms();
      }
    } catch (error) {
      console.error("Error updating room:", error);
      showToast("error", "Error al actualizar la sala");
    }
  };

  const handleDeleteRoom = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar esta sala?")) {
      return;
    }

    try {
      const response = await deleteRoom(id);
      if (response.data?.success) {
        showToast("success", "Sala eliminada exitosamente");
        loadRooms();
      }
    } catch (error) {
      console.error("Error deleting room:", error);
      showToast("error", "Error al eliminar la sala");
    }
  };

  // schedule creation removed

  const handleCreateSeats = async () => {
    try {
      const seatsData = generateSeatsData();
      const response = await createRoomSeats(selectedRoom.id, seatsData);
      if (response.data?.success) {
        showToast("success", "Asientos creados exitosamente");
        setIsSeatsModalOpen(false);
        loadRooms();
      }
    } catch (error) {
      console.error("Error creating seats:", error);
      showToast("error", "Error al crear los asientos");
    }
  };

  const generateSeatsData = () => {
    const seats = [];
    const totalSeats = seatsConfig.rows * seatsConfig.seatsPerRow;
    const regularSeats = Math.floor(totalSeats * seatsConfig.seatTypes.regular);
    const premiumSeats = Math.floor(totalSeats * seatsConfig.seatTypes.premium);
    const vipSeats = totalSeats - regularSeats - premiumSeats;

    let seatId = 1;
    let regularCount = 0;
    let premiumCount = 0;
    let vipCount = 0;

    for (let row = 1; row <= seatsConfig.rows; row++) {
      for (let seat = 1; seat <= seatsConfig.seatsPerRow; seat++) {
        let seatType = "regular";
        if (vipCount < vipSeats) {
          seatType = "vip";
          vipCount++;
        } else if (premiumCount < premiumSeats) {
          seatType = "premium";
          premiumCount++;
        } else {
          regularCount++;
        }

        seats.push({
          row_number: String.fromCharCode(64 + row),
          seat_number: seat,
          seat_type: seatType,
        });
        seatId++;
      }
    }

    return { seats };
  };

  const handleEditRoomClick = (room) => {
    setEditingRoom(room);
    setRoomFormData({
      name: room.name || "",
      capacity: room.capacity || "",
      screenType: room.screenType || "2D",
      isActive: room.isActive !== undefined ? room.isActive : true,
    });
    setIsRoomModalOpen(true);
  };

  const handleNewRoomClick = () => {
    setEditingRoom(null);
    resetRoomForm();
    setIsRoomModalOpen(true);
  };

  // schedules removed - no-op

  const handleCreateSeatsClick = (room) => {
    setSelectedRoom(room);
    setIsSeatsModalOpen(true);
  };

  const resetRoomForm = () => {
    setRoomFormData({
      name: "",
      capacity: "",
      screenType: "2D",
      isActive: true,
    });
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const roomColumns = [
    {
      key: "name",
      header: "Nombre",
      render: (room) => (
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
            <Monitor className="h-5 w-5 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {room.name}
            </p>
            <p
              className="text-sm text-gray-500 dark:text-gray-400"
              title={JSON.stringify(room)}
            >
              {room.screenType || room.screen_type || room.screen || "N/D"}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "capacity",
      header: "Capacidad",
      render: (room) => (
        <div className="flex items-center space-x-1">
          <Users className="h-4 w-4 text-gray-400" />
          <span>{room.capacity} asientos</span>
        </div>
      ),
    },
    {
      key: "screenType",
      header: "Tipo de Pantalla",
      render: (room) => (
        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs rounded-full">
          {room.screenType}
        </span>
      ),
    },
    {
      key: "isActive",
      header: "Estado",
      render: (room) => (
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            room.isActive
              ? "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400"
              : "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400"
          }`}
        >
          {room.isActive ? "Activa" : "Inactiva"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      render: (room) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleCreateSeatsClick(room)}
            className="p-1 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
            title="Crear Asientos"
          >
            <Users className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleEditRoomClick(room)}
            className="p-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleDeleteRoom(room.id)}
            className="p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  // Client-side filtering for rooms
  const filteredRooms = rooms.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      String(r.id || "").toLowerCase().includes(q) ||
      String(r.name || "").toLowerCase().includes(q) ||
      String(r.screenType || r.screen_type || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestión de Salas
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Administra salas, asientos y horarios de proyección
          </p>
        </div>
          <div className="flex space-x-3">
            <Button onClick={handleNewRoomClick}>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Sala
            </Button>
          </div>
      </div>

        <Card>
          <div className="flex space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Buscar salas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button onClick={() => loadRooms()}>
              <Search className="mr-2 h-4 w-4" />
              Buscar
            </Button>
          </div>
        </Card>

        <Table
          columns={roomColumns}
          data={filteredRooms}
          loading={loading}
          onRowClick={(room) => handleEditRoomClick(room)}
        />

      {/* Room Modal */}
      <Modal
        isOpen={isRoomModalOpen}
        onClose={() => {
          setIsRoomModalOpen(false);
          setEditingRoom(null);
          resetRoomForm();
        }}
        title={editingRoom ? "Editar Sala" : "Nueva Sala"}
      >
        <div className="space-y-4">
          <Input
            label="Nombre de la Sala"
            name="name"
            value={roomFormData.name}
            onChange={(e) =>
              setRoomFormData({ ...roomFormData, name: e.target.value })
            }
            required
          />
          <Input
            label="Capacidad"
            name="capacity"
            type="number"
            value={roomFormData.capacity}
            onChange={(e) =>
              setRoomFormData({ ...roomFormData, capacity: e.target.value })
            }
            required
          />
          <Select
            label="Tipo de Pantalla"
            name="screenType"
            value={roomFormData.screenType}
            onChange={(e) =>
              setRoomFormData({ ...roomFormData, screenType: e.target.value })
            }
            options={[
              { value: "2D", label: "2D" },
              { value: "3D", label: "3D" },
              { value: "IMAX", label: "IMAX" },
            ]}
            required
          />
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsRoomModalOpen(false);
                setEditingRoom(null);
                resetRoomForm();
              }}
            >
              Cancelar
            </Button>
            <Button
              onClick={editingRoom ? handleUpdateRoom : handleCreateRoom}
            >
              {editingRoom ? "Actualizar" : "Crear"} Sala
            </Button>
          </div>
        </div>
      </Modal>

      {/* Schedule Modal removed */}

      {/* Seats Modal */}
      <Modal
        isOpen={isSeatsModalOpen}
        onClose={() => {
          setIsSeatsModalOpen(false);
          setSelectedRoom(null);
        }}
        title={`Crear Asientos - ${selectedRoom?.name}`}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Filas"
              name="rows"
              type="number"
              value={seatsConfig.rows}
              onChange={(e) =>
                setSeatsConfig({ ...seatsConfig, rows: parseInt(e.target.value) })
              }
              required
            />
            <Input
              label="Asientos por Fila"
              name="seatsPerRow"
              type="number"
              value={seatsConfig.seatsPerRow}
              onChange={(e) =>
                setSeatsConfig({ ...seatsConfig, seatsPerRow: parseInt(e.target.value) })
              }
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Distribución de Asientos
            </label>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Regulares (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={seatsConfig.seatTypes.regular * 100}
                  onChange={(e) =>
                    setSeatsConfig({
                      ...seatsConfig,
                      seatTypes: {
                        ...seatsConfig.seatTypes,
                        regular: parseFloat(e.target.value) / 100,
                      },
                    })
                  }
                  className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Premium (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={seatsConfig.seatTypes.premium * 100}
                  onChange={(e) =>
                    setSeatsConfig({
                      ...seatsConfig,
                      seatTypes: {
                        ...seatsConfig.seatTypes,
                        premium: parseFloat(e.target.value) / 100,
                      },
                    })
                  }
                  className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  VIP (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={seatsConfig.seatTypes.vip * 100}
                  onChange={(e) =>
                    setSeatsConfig({
                      ...seatsConfig,
                      seatTypes: {
                        ...seatsConfig.seatTypes,
                        vip: parseFloat(e.target.value) / 100,
                      },
                    })
                  }
                  className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Total de asientos:</strong> {seatsConfig.rows * seatsConfig.seatsPerRow}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Regulares:</strong> {Math.floor(seatsConfig.rows * seatsConfig.seatsPerRow * seatsConfig.seatTypes.regular)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Premium:</strong> {Math.floor(seatsConfig.rows * seatsConfig.seatsPerRow * seatsConfig.seatTypes.premium)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>VIP:</strong> {Math.floor(seatsConfig.rows * seatsConfig.seatsPerRow * seatsConfig.seatTypes.vip)}
            </p>
          </div>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsSeatsModalOpen(false);
                setSelectedRoom(null);
              }}
            >
              Cancelar
            </Button>
            <Button onClick={handleCreateSeats}>
              Crear Asientos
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

export default Rooms;
