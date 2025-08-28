import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function HabiesData() {
  const { id } = useParams();

  const [progressList, setProgressList] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  // Fetch progress list
  const fetchHobbies = async () => {
    try {
      const response = await axios.get(`/progress/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
      });
      setProgressList(response.data.progress || []);
    } catch (error) {
      console.error("Error fetching hobbies:", error.response?.data || error.message);
    }
  };

  // Fetch progress analysis
  const fetchProgress = async () => {
    try {
      const response = await axios.get(`/progress/analysis/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
      });
      setAnalysis(response.data);
    } catch (error) {
      console.error("Error fetching progress:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchHobbies();
    fetchProgress();
  }, []);

  // Chart Data
  const chartData = analysis
    ? [
        { name: "Completed", value: analysis.completedCount },
        { name: "Remaining", value: analysis.totalRecords - analysis.completedCount },
      ]
    : [];

  const COLORS = ["#4CAF50", "#FF7043"];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Habit Progress</h2>

      {/* Responsive Table */}
      <div className="overflow-x-auto max-h-80 overflow-y-auto bg-white rounded-lg shadow-md mb-6">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {progressList.length > 0 ? (
              progressList.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="px-4 py-2">
                    {format(new Date(p.progressData), "yyyy-MM-dd")}
                  </td>
                  <td
                    className={`px-4 py-2 font-medium ${
                      p.status === "Completed"
                        ? "text-green-600"
                        : p.status === "Missed"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {p.status}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="px-4 py-4 text-center text-gray-500">
                  No progress records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Chart */}
      {analysis && (
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold mb-2">Completion Rate</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <p className="mt-2 text-center font-medium text-gray-700">
            Completion Rate: {analysis.completionRate}
          </p>
        </div>
      )}
    </div>
  );
}

export default HabiesData;
