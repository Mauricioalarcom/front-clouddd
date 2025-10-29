import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Star,
  Calendar,
  Clock,
} from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import Table from "../components/Table";
import Modal from "../components/Modal";
import Input from "../components/Input";
import Select from "../components/Select";
import Toast from "../components/Toast";
import {
  getMovies,
  createMovie,
  updateMovie,
  deleteMovie,
  searchMovies,
  getGenres,
  createGenre,
} from "../services/api";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenreModalOpen, setIsGenreModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    genre: "",
    duration: "",
    releaseDate: "",
    rating: "",
    director: "",
    cast: "",
    posterUrl: "",
    trailerUrl: "",
    isActive: true,
  });
  const [genreFormData, setGenreFormData] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    loadMovies();
    loadGenres();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const response = await getMovies();
      if (response.data?.success) {
        setMovies(response.data.data);
      }
    } catch (error) {
      console.error("Error loading movies:", error);
      showToast("error", "Error al cargar las películas");
    } finally {
      setLoading(false);
    }
  };

  const loadGenres = async () => {
    try {
      const response = await getGenres();
      if (response.data?.success) {
        setGenres(response.data.data);
      }
    } catch (error) {
      console.error("Error loading genres:", error);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadMovies();
      return;
    }

    try {
      setLoading(true);
      const response = await searchMovies(searchQuery);
      if (response.data?.success) {
        setMovies(response.data.data);
      }
    } catch (error) {
      console.error("Error searching movies:", error);
      showToast("error", "Error al buscar películas");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMovie = async () => {
    try {
      const response = await createMovie(formData);
      if (response.data?.success) {
        showToast("success", "Película creada exitosamente");
        setIsModalOpen(false);
        resetForm();
        loadMovies();
      }
    } catch (error) {
      console.error("Error creating movie:", error);
      showToast("error", "Error al crear la película");
    }
  };

  const handleUpdateMovie = async () => {
    try {
      const response = await updateMovie(editingMovie.id, formData);
      if (response.data?.success) {
        showToast("success", "Película actualizada exitosamente");
        setIsModalOpen(false);
        setEditingMovie(null);
        resetForm();
        loadMovies();
      }
    } catch (error) {
      console.error("Error updating movie:", error);
      showToast("error", "Error al actualizar la película");
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar esta película?")) {
      return;
    }

    try {
      const response = await deleteMovie(id);
      if (response.data?.success) {
        showToast("success", "Película eliminada exitosamente");
        loadMovies();
      }
    } catch (error) {
      console.error("Error deleting movie:", error);
      showToast("error", "Error al eliminar la película");
    }
  };

  const handleCreateGenre = async () => {
    try {
      const response = await createGenre(genreFormData);
      if (response.data?.success) {
        showToast("success", "Género creado exitosamente");
        setIsGenreModalOpen(false);
        setGenreFormData({ name: "", description: "" });
        loadGenres();
      }
    } catch (error) {
      console.error("Error creating genre:", error);
      showToast("error", "Error al crear el género");
    }
  };

  const handleEditClick = (movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title || "",
      description: movie.description || "",
      genre: movie.genre || "",
      duration: movie.duration || "",
      releaseDate: movie.releaseDate || "",
      rating: movie.rating || "",
      director: movie.director || "",
      cast: movie.cast || "",
      posterUrl: movie.posterUrl || "",
      trailerUrl: movie.trailerUrl || "",
      isActive: movie.isActive !== undefined ? movie.isActive : true,
    });
    setIsModalOpen(true);
  };

  const handleNewMovieClick = () => {
    setEditingMovie(null);
    resetForm();
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      genre: "",
      duration: "",
      releaseDate: "",
      rating: "",
      director: "",
      cast: "",
      posterUrl: "",
      trailerUrl: "",
      isActive: true,
    });
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const columns = [
    {
      key: "title",
      header: "Título",
      render: (movie) => (
        <div className="flex items-center space-x-3">
          {movie.posterUrl && (
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-12 h-16 object-cover rounded"
            />
          )}
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {movie.title}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {movie.director}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "genre",
      header: "Género",
      render: (movie) => (
        <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-400 text-xs rounded-full">
          {movie.genre}
        </span>
      ),
    },
    {
      key: "duration",
      header: "Duración",
      render: (movie) => (
        <div className="flex items-center space-x-1">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>{movie.duration} min</span>
        </div>
      ),
    },
    {
      key: "rating",
      header: "Calificación",
      render: (movie) => (
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-500" />
          <span>{movie.rating}/10</span>
        </div>
      ),
    },
    {
      key: "releaseDate",
      header: "Estreno",
      render: (movie) => (
        <div className="flex items-center space-x-1">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span>{new Date(movie.releaseDate).toLocaleDateString()}</span>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      render: (movie) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEditClick(movie)}
            className="p-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleDeleteMovie(movie.id)}
            className="p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  // Local client-side filtering so search works in the demo even if backend search is unavailable
  const filteredMovies = movies.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      String(m.id || m._id || "").toLowerCase().includes(q) ||
      String(m.title || "").toLowerCase().includes(q) ||
      String(m.director || "").toLowerCase().includes(q) ||
      String(m.genre || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestión de Películas
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Administra el catálogo de películas del cine
          </p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={() => setIsGenreModalOpen(true)}
          >
            Nuevo Género
          </Button>
          <Button onClick={handleNewMovieClick}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Película
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <div className="flex space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Buscar películas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button onClick={handleSearch}>
            <Search className="mr-2 h-4 w-4" />
            Buscar
          </Button>
        </div>
      </Card>

      {/* Movies Table */}
      <Table
        columns={columns}
        data={filteredMovies}
        loading={loading}
        onRowClick={(movie) => handleEditClick(movie)}
      />

      {/* Movie Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingMovie(null);
          resetForm();
        }}
        title={editingMovie ? "Editar Película" : "Nueva Película"}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Título"
              name="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
            <Select
              label="Género"
              name="genre"
              value={formData.genre}
              onChange={(e) =>
                setFormData({ ...formData, genre: e.target.value })
              }
              options={genres.map((genre) => ({
                value: genre.name,
                label: genre.name,
              }))}
              required
            />
            <Input
              label="Duración (minutos)"
              name="duration"
              type="number"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              required
            />
            <Input
              label="Calificación"
              name="rating"
              type="number"
              min="1"
              max="10"
              step="0.1"
              value={formData.rating}
              onChange={(e) =>
                setFormData({ ...formData, rating: e.target.value })
              }
              required
            />
            <Input
              label="Director"
              name="director"
              value={formData.director}
              onChange={(e) =>
                setFormData({ ...formData, director: e.target.value })
              }
              required
            />
            <Input
              label="Fecha de Estreno"
              name="releaseDate"
              type="date"
              value={formData.releaseDate}
              onChange={(e) =>
                setFormData({ ...formData, releaseDate: e.target.value })
              }
              required
            />
          </div>
          <Input
            label="Elenco"
            name="cast"
            value={formData.cast}
            onChange={(e) =>
              setFormData({ ...formData, cast: e.target.value })
            }
            placeholder="Actor 1, Actor 2, Actor 3..."
          />
          <Input
            label="URL del Póster"
            name="posterUrl"
            value={formData.posterUrl}
            onChange={(e) =>
              setFormData({ ...formData, posterUrl: e.target.value })
            }
            placeholder="https://example.com/poster.jpg"
          />
          <Input
            label="URL del Tráiler"
            name="trailerUrl"
            value={formData.trailerUrl}
            onChange={(e) =>
              setFormData({ ...formData, trailerUrl: e.target.value })
            }
            placeholder="https://youtube.com/watch?v=..."
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Descripción
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-gray-100"
              placeholder="Descripción de la película..."
            />
          </div>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                setEditingMovie(null);
                resetForm();
              }}
            >
              Cancelar
            </Button>
            <Button
              onClick={editingMovie ? handleUpdateMovie : handleCreateMovie}
            >
              {editingMovie ? "Actualizar" : "Crear"} Película
            </Button>
          </div>
        </div>
      </Modal>

      {/* Genre Modal */}
      <Modal
        isOpen={isGenreModalOpen}
        onClose={() => {
          setIsGenreModalOpen(false);
          setGenreFormData({ name: "", description: "" });
        }}
        title="Nuevo Género"
      >
        <div className="space-y-4">
          <Input
            label="Nombre del Género"
            name="name"
            value={genreFormData.name}
            onChange={(e) =>
              setGenreFormData({ ...genreFormData, name: e.target.value })
            }
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Descripción
            </label>
            <textarea
              name="description"
              value={genreFormData.description}
              onChange={(e) =>
                setGenreFormData({ ...genreFormData, description: e.target.value })
              }
              rows={3}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-gray-100"
              placeholder="Descripción del género..."
            />
          </div>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsGenreModalOpen(false);
                setGenreFormData({ name: "", description: "" });
              }}
            >
              Cancelar
            </Button>
            <Button onClick={handleCreateGenre}>
              Crear Género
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

export default Movies;
