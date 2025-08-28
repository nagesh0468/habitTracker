import axios from "axios";
import React, { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const HobbyTable = ({ hobbies, onDelete, onUpdate, onProgress }) => {
  const [selectedHobby, setSelectedHobby] = useState(null);
  const [formData, setFormData] = useState({ title: "", description: "", frequency: "" });
  const nagivate = useNavigate();




  // For progress modal
  const [progressHobby, setProgressHobby] = useState(null);
  const [progressData, setProgressData] = useState({ status: "", progressDate: "" });

  // ------------------ Hobby Update ------------------
  const handleUpdateClick = (hobby) => {
    setSelectedHobby(hobby);
    setFormData({
      title: hobby.title,
      description: hobby.description,
      frequency: hobby.frequency,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (selectedHobby) {
      onUpdate({ ...selectedHobby, ...formData });
      setSelectedHobby(null);
    }
  };

  // ------------------ Progress ------------------
  const handleProgressClick = (hobby) => {
    setProgressHobby(hobby);
    setProgressData({ status: "In Progress", progressDate: "" });
  };

  const handleProgressChange = (e) => {
    const { name, value } = e.target;
    console.log("Progress change:", name, value);
    setProgressData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProgressSave = () => {
    if (progressHobby) {
      onProgress({
        habitId: progressHobby._id,
        status: progressData.status,
        progressData: progressData.progressDate,
      });
      setProgressHobby(null);
    }
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg">
      {/* Scrollable Table */}
      <div className="overflow-y-auto max-h-96 rounded-lg shadow-md">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Hobby Name</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Description</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Frequency</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Start Date</th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {hobbies && hobbies.length > 0 ? (
              hobbies.map((hobby) => (
                <tr key={hobby._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-800">{hobby.title}</td>
                  <td className="px-4 py-2 text-sm text-gray-800">{hobby.description}</td>
                  <td className="px-4 py-2 text-sm text-gray-800">{hobby.frequency}</td>
                  <td className="px-4 py-2 text-sm text-gray-800">{new Date(hobby.startDate).toLocaleDateString()}</td>
                  <td className="px-4 py-2 text-center space-x-2">
                    <button
                      onClick={() => handleUpdateClick(hobby)}
                      className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => onDelete(hobby._id)}
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleProgressClick(hobby)}
                      className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm"
                    >
                      Mark Progress
                    </button>
                    <button
                      onClick={() => nagivate(`/hobbies/${hobby._id}`) }
                      className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm"
                    >
                      View Progress
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-4 py-4 text-center text-gray-500">
                  No hobbies found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ------------------ Update Hobby Modal ------------------ */}
      {selectedHobby && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Update Hobby</h2>

            <div className="space-y-3">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Hobby Name"
                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-600"
              />
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-600"
              />
              <select
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-600"
              >
                <option value="">Select Frequency</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>

            <div className="flex justify-end mt-5 space-x-2">
              <button
                onClick={() => setSelectedHobby(null)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------ Mark Progress Modal ------------------ */}
      {progressHobby && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Mark Progress</h2>

            <div className="space-y-3">
              <input
                type="date"
                name="progressDate"
                value={progressData.progressDate}
                onChange={handleProgressChange}
                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-600"
              />
              <select
                name="status"
                value={progressData.status}
                onChange={handleProgressChange}
                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-600"
              >
                <option value="Completed">Completed</option>
                <option value="Missed">Missed</option>
                <option value="In Progress">In Progress</option>
              </select>
            </div>

            <div className="flex justify-end mt-5 space-x-2">
              <button
                onClick={() => setProgressHobby(null)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleProgressSave}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HobbyTable;
