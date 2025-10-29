// Consumo directo del backend de cines deployado en AWS
import axios from "axios";

// URLs del backend de cines - Load Balancer con puertos específicos
const BASE_URLS = {
  gateway: import.meta.env.VITE_GATEWAY_URL || "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3004",
  movies: import.meta.env.VITE_MOVIES_API_URL || "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3001",
  rooms: import.meta.env.VITE_ROOMS_API_URL || "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3002",
  reservations: import.meta.env.VITE_RESERVATIONS_API_URL || "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3003",
  analytics: import.meta.env.VITE_ANALYTICS_API_URL || "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3005",
};

// Crear instancias de axios para cada servicio
const createAxiosInstance = (baseURL) => {
  const instance = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    withCredentials: false,
  });

  // Interceptor para errores
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error("API Error:", error);
      return Promise.reject(error);
    }
  );

  return instance;
};

export const gatewayAPI = createAxiosInstance(BASE_URLS.gateway);
export const moviesAPI = createAxiosInstance(BASE_URLS.movies);
export const roomsAPI = createAxiosInstance(BASE_URLS.rooms);
export const reservationsAPI = createAxiosInstance(BASE_URLS.reservations);
export const analyticsAPI = createAxiosInstance(BASE_URLS.analytics);

// Función helper para conectar con el backend de cines
const callBackendAPI = async (apiCall, serviceName) => {
  try {
    console.log(`🎬 Conectando con ${serviceName} del backend de cines...`);
    const result = await apiCall();
    console.log(`✅ ${serviceName} - Backend de cines conectado exitosamente`);
    return result;
  } catch (error) {
    console.error(`❌ ${serviceName} - Error del backend de cines:`, error.message);
    throw error;
  }
};

// ============================================================================
// === MOVIES API - CRUD COMPLETO ===
// ============================================================================

// GET - Listar películas
export const getMovies = (page = 1, limit = 50) =>
  callBackendAPI(
    () => moviesAPI.get(`/api/movies?page=${page}&limit=${limit}`),
    "Movies API"
  );

// GET - Obtener una película por ID
export const getMovie = (id) => 
  callBackendAPI(
    () => moviesAPI.get(`/api/movies/${id}`),
    "Movies API"
  );

// POST - Crear nueva película
export const createMovie = (data) =>
  callBackendAPI(
    () => moviesAPI.post("/api/movies", data),
    "Movies API"
  );

// PUT - Actualizar película existente
export const updateMovie = (id, data) =>
  callBackendAPI(
    () => moviesAPI.put(`/api/movies/${id}`, data),
    "Movies API"
  );

// DELETE - Eliminar película
export const deleteMovie = (id) =>
  callBackendAPI(
    () => moviesAPI.delete(`/api/movies/${id}`),
    "Movies API"
  );

// GET - Buscar películas
export const searchMovies = (query) =>
  callBackendAPI(
    () => moviesAPI.get(`/api/movies/search?q=${query}`),
    "Movies API"
  );

// GET - Películas destacadas
export const getFeaturedMovies = () =>
  callBackendAPI(
    () => moviesAPI.get("/api/movies/featured"),
    "Movies API"
  );

// GET - Listar géneros
export const getGenres = () =>
  callBackendAPI(
    () => moviesAPI.get("/api/genres"),
    "Movies API"
  );

// POST - Crear nuevo género
export const createGenre = (data) =>
  callBackendAPI(
    () => moviesAPI.post("/api/genres", data),
    "Movies API"
  );

// ============================================================================
// === ROOMS API - CRUD COMPLETO ===
// ============================================================================

// GET - Listar salas
export const getRooms = () =>
  callBackendAPI(
    () => roomsAPI.get("/api/rooms"),
    "Rooms API"
  );

// GET - Obtener una sala por ID
export const getRoom = (id) =>
  callBackendAPI(
    () => roomsAPI.get(`/api/rooms/${id}`),
    "Rooms API"
  );

// POST - Crear nueva sala
export const createRoom = (data) =>
  callBackendAPI(
    () => roomsAPI.post("/api/rooms", data),
    "Rooms API"
  );

// PUT - Actualizar sala existente
export const updateRoom = (id, data) =>
  callBackendAPI(
    () => roomsAPI.put(`/api/rooms/${id}`, data),
    "Rooms API"
  );

// DELETE - Eliminar sala
export const deleteRoom = (id) =>
  callBackendAPI(
    () => roomsAPI.delete(`/api/rooms/${id}`),
    "Rooms API"
  );

// GET - Obtener asientos de una sala
export const getRoomSeats = (roomId) =>
  callBackendAPI(
    () => roomsAPI.get(`/api/rooms/${roomId}/seats`),
    "Rooms API"
  );

// POST - Crear asientos para una sala
export const createRoomSeats = (roomId, data) =>
  callBackendAPI(
    () => roomsAPI.post(`/api/rooms/${roomId}/seats`, data),
    "Rooms API"
  );

// GET - Listar horarios
export const getSchedules = (movieId, roomId) => {
  const params = new URLSearchParams();
  if (movieId) params.append("movie_id", movieId);
  if (roomId) params.append("room_id", roomId);
  return callBackendAPI(
    () => roomsAPI.get(`/api/schedules?${params.toString()}`),
    "Rooms API"
  );
};

// POST - Crear nuevo horario
export const createSchedule = (data) =>
  callBackendAPI(
    () => roomsAPI.post("/api/schedules", data),
    "Rooms API"
  );

// GET - Horarios por película
export const getSchedulesByMovie = (movieId) =>
  callBackendAPI(
    () => roomsAPI.get(`/api/schedules/movie/${movieId}`),
    "Rooms API"
  );

// ============================================================================
// === RESERVATIONS API - CRUD COMPLETO ===
// ============================================================================

// GET - Listar reservas
export const getReservations = () =>
  callBackendAPI(
    () => reservationsAPI.get("/api/reservations"),
    "Reservations API"
  );

// GET - Obtener una reserva por ID
export const getReservation = (id) =>
  callBackendAPI(
    () => reservationsAPI.get(`/api/reservations/${id}`),
    "Reservations API"
  );

// POST - Crear nueva reserva
export const createReservation = (data) =>
  callBackendAPI(
    () => reservationsAPI.post("/api/reservations", data),
    "Reservations API"
  );

// PUT - Actualizar reserva existente
export const updateReservation = (id, data) =>
  callBackendAPI(
    () => reservationsAPI.put(`/api/reservations/${id}`, data),
    "Reservations API"
  );

// DELETE - Eliminar reserva
export const deleteReservation = (id) =>
  callBackendAPI(
    () => reservationsAPI.delete(`/api/reservations/${id}`),
    "Reservations API"
  );

// PUT - Cancelar reserva
export const cancelReservation = (id) =>
  callBackendAPI(
    () => reservationsAPI.put(`/api/reservations/${id}/cancel`),
    "Reservations API"
  );

// GET - Reservas por usuario
export const getUserReservations = (userId) =>
  callBackendAPI(
    () => reservationsAPI.get(`/api/reservations/user/${userId}`),
    "Reservations API"
  );

// GET - Reservas por película
export const getReservationsByMovie = (movieId) =>
  callBackendAPI(
    () => reservationsAPI.get(`/api/reservations/movie/${movieId}`),
    "Reservations API"
  );

// ============================================================================
// === USERS API - CRUD COMPLETO ===
// ============================================================================

// GET - Listar usuarios
export const getUsers = () =>
  callBackendAPI(
    () => reservationsAPI.get("/api/users"),
    "Users API"
  );

// GET - Obtener un usuario por ID
export const getUser = (id) =>
  callBackendAPI(
    () => reservationsAPI.get(`/api/users/${id}`),
    "Users API"
  );

// POST - Crear nuevo usuario
export const createUser = (data) =>
  callBackendAPI(
    () => reservationsAPI.post("/api/users", data),
    "Users API"
  );

// PUT - Actualizar usuario existente
export const updateUser = (id, data) =>
  callBackendAPI(
    () => reservationsAPI.put(`/api/users/${id}`, data),
    "Users API"
  );

// DELETE - Eliminar usuario
export const deleteUser = (id) =>
  callBackendAPI(
    () => reservationsAPI.delete(`/api/users/${id}`),
    "Users API"
  );

// ============================================================================
// === PAYMENTS API ===
// ============================================================================

// POST - Procesar pago
export const processPayment = (data) =>
  callBackendAPI(
    () => reservationsAPI.post("/api/payments", data),
    "Payments API"
  );

// GET - Obtener pago por reserva
export const getPaymentByReservation = (reservationId) =>
  callBackendAPI(
    () => reservationsAPI.get(`/api/payments/reservation/${reservationId}`),
    "Payments API"
  );

// ============================================================================
// === GATEWAY API - ENDPOINTS ORQUESTADOS ===
// ============================================================================

// GET - Horarios completos con información de películas y salas
export const getShowtimes = (movieId, roomId, date) => {
  const params = new URLSearchParams();
  if (movieId) params.append("movieId", movieId);
  if (roomId) params.append("roomId", roomId);
  if (date) params.append("date", date);
  return callBackendAPI(
    () => gatewayAPI.get(`/api/showtimes?${params.toString()}`),
    "Gateway API"
  );
};

// POST - Reservar ticket
export const bookTicket = (data) =>
  callBackendAPI(
    () => gatewayAPI.post("/api/book-ticket", data),
    "Gateway API"
  );

// GET - Dashboard del usuario
export const getUserDashboard = (userId) =>
  callBackendAPI(
    () => gatewayAPI.get(`/api/user-dashboard/${userId}`),
    "Gateway API"
  );

// GET - Detalles completos de una película
export const getMovieDetails = (movieId) =>
  callBackendAPI(
    () => gatewayAPI.get(`/api/movie-details/${movieId}`),
    "Gateway API"
  );

// ============================================================================
// === ANALYTICS API - REPORTES Y ANÁLISIS ===
// ============================================================================

// GET - Análisis de ingresos
export const getRevenueAnalytics = (period = "month", startDate, endDate) => {
  const params = new URLSearchParams();
  params.append("period", period);
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  return callBackendAPI(
    () => analyticsAPI.get(`/api/analytics/revenue?${params.toString()}`),
    "Analytics API"
  );
};

// GET - Películas más populares
export const getPopularMovies = (limit = 10, period = "month") =>
  callBackendAPI(
    () => analyticsAPI.get(`/api/analytics/popular-movies?limit=${limit}&period=${period}`),
    "Analytics API"
  );

// GET - Ocupación de salas
export const getOccupancyAnalytics = (period = "week", roomId) => {
  const params = new URLSearchParams();
  params.append("period", period);
  if (roomId) params.append("roomId", roomId);
  return callBackendAPI(
    () => analyticsAPI.get(`/api/analytics/occupancy?${params.toString()}`),
    "Analytics API"
  );
};

// GET - Comportamiento de usuarios
export const getUserBehaviorAnalytics = (period = "month") =>
  callBackendAPI(
    () => analyticsAPI.get(`/api/analytics/user-behavior?period=${period}`),
    "Analytics API"
  );

// GET - Dashboard con métricas generales
export const getAnalyticsDashboard = (period = "month") =>
  callBackendAPI(
    () => analyticsAPI.get(`/api/analytics/dashboard?period=${period}`),
    "Analytics API"
  );

// ============================================================================
// === HEALTH CHECKS ===
// ============================================================================

export const getServicesHealth = async () => {
  try {
    console.log("🎬 Verificando estado del backend de cines...");
    const healthChecks = [
      gatewayAPI.get("/health"),
      moviesAPI.get("/health"),
      roomsAPI.get("/health"),
      reservationsAPI.get("/health"),
      analyticsAPI.get("/health"),
    ];
    const results = await Promise.allSettled(healthChecks);
    console.log("✅ Backend de cines - Health check completado");
    return results;
  } catch (error) {
    console.error("❌ Error verificando estado del backend de cines:", error.message);
    throw error;
  }
};

export default {
  // Movies
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie,
  searchMovies,
  getFeaturedMovies,
  getGenres,
  createGenre,

  // Rooms
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
  getRoomSeats,
  createRoomSeats,
  getSchedules,
  createSchedule,
  getSchedulesByMovie,

  // Reservations
  getReservations,
  getReservation,
  createReservation,
  updateReservation,
  deleteReservation,
  cancelReservation,
  getUserReservations,
  getReservationsByMovie,

  // Users
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,

  // Payments
  processPayment,
  getPaymentByReservation,

  // Gateway
  getShowtimes,
  bookTicket,
  getUserDashboard,
  getMovieDetails,

  // Analytics
  getRevenueAnalytics,
  getPopularMovies,
  getOccupancyAnalytics,
  getUserBehaviorAnalytics,
  getAnalyticsDashboard,

  // Health
  getServicesHealth,
};