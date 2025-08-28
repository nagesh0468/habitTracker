import React, { useState } from "react";
import usePost from "../../customeHooks/usePostData";
import { createHobby, getHobbies } from "../../components/apis/allApis";
import HobbiesList from "./HobiesList";
import useGetData from "../../customeHooks/usegetData";

function CreateHobbies() {
  const user = JSON.parse(localStorage.getItem("user")) || null;
  const token = localStorage.getItem("token") || "";
  const {data, refetch: fetchData } = useGetData(getHobbies, localStorage.getItem("token") || "");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    frequency: "",
    userId: user?._id || "",
  });

  const { title, description, frequency } = formData;
  const postData = usePost(createHobby, formData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await postData();
    console.log("form data", formData, res);
    setIsModalOpen(false);
    setFormData({ title: "", description: "", frequency: "", userId: user?._id || "" });
    fetchData();
    
   
  };

  return (
   <div className="w-full h-['80vh'] bg-slate-900 p-4 sm:p-6">
  <div className="max-w-7xl mx-auto">
    {/* Top Bar */}
    <div className="flex justify-end mb-6">
      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-slate-800 border-2 text-white px-3 py-2 sm:px-4 rounded-lg hover:bg-slate-700 transition text-sm sm:text-base"
      >
        + Add Hobby
      </button>
    </div>

    {/* Hobbies List */}
    <HobbiesList data={data} fetchData={fetchData} />
  </div>

  {/* Modal */}
  {isModalOpen && (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md sm:max-w-lg rounded-2xl p-6 shadow-lg relative">
        {/* Close button */}
        <button
          onClick={() => setIsModalOpen(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ✕
        </button>
        <h2 className="text-black font-bold text-2xl text-center mb-6">
              Create Hobby
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Hobby Name */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Hobby Name
                </label>
                <input
                  type="text"
                  placeholder="Enter hobby name"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-600"
                  name="title"
                  value={title}
                  onChange={handleChange}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="Enter description"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-600"
                  name="description"
                  value={description}
                  onChange={handleChange}
                />
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Frequency
                </label>
                <select
                  name="frequency"
                  value={frequency}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-600"
                >
                  <option value="">Select...</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-slate-900 text-white py-2 rounded-lg font-semibold hover:bg-slate-700 transition duration-200"
              >
                Create Hobby
              </button>
            </form>
      </div>
    </div>
  )}
   </div>
  );
}

export default CreateHobbies;
