import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Film,
  Building2,
  Calendar,
  Users,
  TrendingUp,
  DollarSign,
  Clock,
  Star,
} from "lucide-react";
import Card from "../components/Card";
import { getAnalyticsDashboard, getServicesHealth } from "../services/api";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [servicesStatus, setServicesStatus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [dashboardResponse, healthResponse] = await Promise.all([
        getAnalyticsDashboard(),
        getServicesHealth(),
      ]);

      if (dashboardResponse.data?.success) {
        setDashboardData(dashboardResponse.data.data);
      }

      if (healthResponse) {
        setServicesStatus(healthResponse);
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: "Total Películas",
      value: dashboardData?.overview?.totalMovies || 0,
      icon: Film,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Salas Disponibles",
      value: dashboardData?.overview?.totalRooms || 0,
      icon: Building2,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "Usuarios Registrados",
      value: dashboardData?.overview?.totalUsers || 0,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Reservas Totales",
      value: dashboardData?.overview?.totalReservations || 0,
      icon: Calendar,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
    },
    {
      title: "Ingresos Totales",
      value: `$${dashboardData?.overview?.totalRevenue?.toLocaleString() || 0}`,
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/20",
    },
    {
      title: "Precio Promedio",
      value: `$${dashboardData?.overview?.averageTicketPrice?.toFixed(2) || 0}`,
      icon: TrendingUp,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/20",
    },
  ];

  const getServiceStatus = (serviceName) => {
    const service = servicesStatus.find((s) => s.status === "fulfilled");
    return service ? "online" : "offline";
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Resumen general del sistema de gestión de cine
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Services Status */}
      <Card title="Estado de Servicios">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { name: "Gateway API", status: getServiceStatus("gateway") },
            { name: "Movies API", status: getServiceStatus("movies") },
            { name: "Rooms API", status: getServiceStatus("rooms") },
            { name: "Reservations API", status: getServiceStatus("reservations") },
            { name: "Analytics API", status: getServiceStatus("analytics") },
          ].map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center space-x-2"
            >
              <div
                className={`w-3 h-3 rounded-full ${
                  service.status === "online"
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {service.name}
              </span>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Top Movies */}
      {dashboardData?.topMovies && dashboardData.topMovies.length > 0 && (
        <Card title="Películas Más Populares">
          <div className="space-y-4">
            {dashboardData.topMovies.map((movie, index) => (
              <motion.div
                key={movie.movieId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full">
                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Película {movie.movieId}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {movie.reservations} reservas
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {movie.reservations}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <Card title="Acciones Rápidas">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Agregar Película", icon: Film, href: "/movies" },
            { title: "Gestionar Salas", icon: Building2, href: "/rooms" },
            { title: "Ver Reservas", icon: Calendar, href: "/reservations" },
            { title: "Ver Analíticas", icon: TrendingUp, href: "/analytics" },
          ].map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.a
                key={action.title}
                href={action.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <Icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {action.title}
                </span>
              </motion.a>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
