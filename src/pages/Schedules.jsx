import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import Table from "../components/Table";
import Input from "../components/Input";
import { getShowtimes } from "../services/api";

const Schedules = () => {
  const [movieId, setMovieId] = useState("");
  const [roomId, setRoomId] = useState("");
  const [date, setDate] = useState("");
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadShowtimes = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getShowtimes(movieId || undefined, roomId || undefined, date || undefined);
      if (res.data?.success) {
        setShowtimes(res.data.data || []);
      } else {
        setShowtimes(res.data?.data || []);
      }
    } catch (err) {
      console.error("Error loading showtimes:", err);
      setError("No se pudieron cargar los horarios. Revisa la conexión al backend.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "movieTitle", header: "Película", render: (s) => s.movie?.title || s.movieTitle || "-" },
    { key: "roomName", header: "Sala", render: (s) => s.room?.name || s.roomName || "-" },
    {
      key: "showTime",
      header: "Horario",
      render: (s) => (
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>{new Date(s.show_time || s.showTime || s.datetime).toLocaleString()}</span>
        </div>
      ),
    },
    { key: "price", header: "Precio", render: (s) => `$ ${s.price?.toFixed ? s.price.toFixed(2) : s.price || "-"}` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Horarios / Showtimes</h1>
          <p className="text-gray-600 dark:text-gray-400">Consulta los horarios disponibles por película, sala o fecha.</p>
        </div>
      </div>

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <Input label="Movie ID" name="movieId" value={movieId} onChange={(e) => setMovieId(e.target.value)} placeholder="ID de la película (opcional)" />
          </div>
          <div>
            <Input label="Room ID" name="roomId" value={roomId} onChange={(e) => setRoomId(e.target.value)} placeholder="ID de la sala (opcional)" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Fecha</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500" />
          </div>
          <div className="flex space-x-2">
            <Button onClick={loadShowtimes} className="px-4">Buscar</Button>
            <Button variant="outline" onClick={() => { setMovieId(""); setRoomId(""); setDate(""); setShowtimes([]); }}>Limpiar</Button>
          </div>
        </div>
      </Card>

      {error && (
        <div className="text-red-500">{error}</div>
      )}

      <Table columns={columns} data={showtimes} loading={loading} />
    </div>
  );
};

export default Schedules;
