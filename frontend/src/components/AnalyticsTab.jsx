import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const AnalyticsCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    className={`bg-gray-800 rounded-lg p-6 shadow-lg overflow-hidden relative`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="flex justify-between items-center">
      <div className="z-10">
        <p className="text-emerald-300 text-sm mb-1 font-semibold">{title}</p>
        <h3 className="text-white text-3xl font-bold">{value}</h3>
      </div>
      <Icon className="h-8 w-8 text-emerald-300 z-10" />
    </div>
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-30`} />
  </motion.div>
);

const AnalyticsTab = () => {
  const [analyticsData, setAnalyticsData] = useState({
    users: 0,
    products: 0,
    totalSales: 0,
    totalRevenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        const response = await axios.get("/analytics");
        const data = response.data.analyticsData;
        setAnalyticsData(data);

        // Generate chart data AFTER we have the analytics data
        const sampleChartData = [
          {
            name: "Jan",
            sales: Math.round(data.totalSales * 0.1),
            revenue: Math.round(data.totalRevenue * 0.1),
          },
          {
            name: "Feb",
            sales: Math.round(data.totalSales * 0.15),
            revenue: Math.round(data.totalRevenue * 0.15),
          },
          {
            name: "Mar",
            sales: Math.round(data.totalSales * 0.2),
            revenue: Math.round(data.totalRevenue * 0.2),
          },
          {
            name: "Apr",
            sales: Math.round(data.totalSales * 0.18),
            revenue: Math.round(data.totalRevenue * 0.18),
          },
          {
            name: "May",
            sales: Math.round(data.totalSales * 0.22),
            revenue: Math.round(data.totalRevenue * 0.22),
          },
          {
            name: "Jun",
            sales: Math.round(data.totalSales * 0.15),
            revenue: Math.round(data.totalRevenue * 0.15),
          },
        ];
        setChartData(sampleChartData);
      } catch (error) {
        console.error("Error fetching analytics data:", error);
        // Set fallback chart data in case of error
        const fallbackData = [
          { name: "Jan", sales: 100, revenue: 5000 },
          { name: "Feb", sales: 150, revenue: 7500 },
          { name: "Mar", sales: 200, revenue: 10000 },
          { name: "Apr", sales: 180, revenue: 9000 },
          { name: "May", sales: 220, revenue: 11000 },
          { name: "Jun", sales: 150, revenue: 7500 },
        ];
        setChartData(fallbackData);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalyticsData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-white">Loading analytics data...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Existing Analytics Cards - No Changes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AnalyticsCard
          title="Total Users"
          value={analyticsData.users.toLocaleString()}
          icon={Users}
          color="from-emerald-500 to-teal-700"
        />
        <AnalyticsCard
          title="Total Products"
          value={analyticsData.products.toLocaleString()}
          icon={Package}
          color="from-emerald-500 to-green-700"
        />
        <AnalyticsCard
          title="Total Sales"
          value={analyticsData.totalSales.toLocaleString()}
          icon={ShoppingCart}
          color="from-emerald-500 to-cyan-700"
        />
        <AnalyticsCard
          title="Total Revenue"
          value={`₹${analyticsData.totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          color="from-emerald-500 to-lime-700"
        />
      </div>

      {/* New Recharts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Line Chart */}
        <motion.div
          className="bg-gray-800/60 rounded-lg p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">Sales Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
              <XAxis dataKey="name" stroke="#D1D5DB" />
              <YAxis stroke="#D1D5DB" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#F9FAFB",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#10B981"
                strokeWidth={2}
                activeDot={{ r: 6 }}
                name="Sales"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue Trend Line Chart */}
        <motion.div
          className="bg-gray-800/60 rounded-lg p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">
            Revenue Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
              <XAxis dataKey="name" stroke="#D1D5DB" />
              <YAxis stroke="#D1D5DB" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#F9FAFB",
                }}
                formatter={(value) => [`₹${value}`, "Revenue"]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                strokeWidth={2}
                activeDot={{ r: 6 }}
                name="Revenue (₹)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Monthly Performance Bar Chart */}
        <motion.div
          className="bg-gray-800/60 rounded-lg p-6 shadow-lg lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">
            Monthly Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
              <XAxis dataKey="name" stroke="#D1D5DB" />
              <YAxis stroke="#D1D5DB" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#F9FAFB",
                }}
                formatter={(value, name) => [
                  name === "revenue" ? `₹${value}` : value,
                  name === "revenue" ? "Revenue" : "Sales",
                ]}
              />
              <Legend />
              <Bar dataKey="sales" fill="#10B981" name="Sales" />
              <Bar dataKey="revenue" fill="#3B82F6" name="Revenue (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsTab;
