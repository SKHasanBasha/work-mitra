import React, { useState, useEffect } from "react";
import { Wrench, Calendar, Clock, FileText, Send } from "lucide-react";
import axios from "axios";

const WorkRequest = () => {
  const [form, setForm] = useState({
    workType: "",
    date: "",
    time: "",
    description: "",
  });

  const [workTypes, setWorkTypes] = useState([]);

  // Fetch work types from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/worktypes")
      .then((res) => setWorkTypes(res.data))
      .catch((err) => console.log("Error fetching worktypes:", err));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit Request → Store in DB
  const handleSubmit = async () => {
    if (!form.workType || !form.date || !form.time || !form.description) {
      alert("Please fill all the fields!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/submitrequests", form);
      alert("Your request has been submitted!");

      // Reset form after submit
      setForm({
        workType: "",
        date: "",
        time: "",
        description: "",
      });
    } catch (err) {
      console.error("Error submitting request:", err);
      alert("Something went wrong while submitting the request.");
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200 my-10">
      <h2 className="text-3xl font-bold flex items-center gap-3 text-indigo-700 mb-6">
        <Wrench size={30} /> Request a Worker
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Work Type */}
        <div>
          <label className="font-semibold">Select Work Needed</label>
          <select
            name="workType"
            value={form.workType}
            onChange={handleChange}
            className="w-full mt-2 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">Choose work type</option>
            {workTypes.map((type) => (
              <option key={type._id} value={type.name}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="font-semibold flex items-center gap-2">
            <Calendar size={18} /> Preferred Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full mt-2 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Time */}
        <div>
          <label className="font-semibold flex items-center gap-2">
            <Clock size={18} /> Preferred Time
          </label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full mt-2 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label className="font-semibold flex items-center gap-2">
            <FileText size={18} /> Describe the Issue
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            placeholder="Ex: Wiring issue, water leakage, furniture repair..."
            className="w-full mt-2 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          ></textarea>
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition"
      >
        <Send size={18} /> Submit Request
      </button>
    </div>
  );
};

export default WorkRequest;
