import React, { useState } from "react";
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  BarChart3,
  Footprints,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Attendance = () => {
  const [checkedIn, setCheckedIn] = useState(false);
  const [time, setTime] = useState({ in: null, out: null });

  const handleCheckIn = () => {
    setCheckedIn(true);
    setTime({ ...time, in: new Date().toLocaleTimeString() });
  };

  const handleCheckOut = () => {
    setCheckedIn(false);
    setTime({ ...time, out: new Date().toLocaleTimeString() });
  };

  const weeklyStatus = [
    { day: "Mon", status: "present" },
    { day: "Tue", status: "present" },
    { day: "Wed", status: "absent" },
    { day: "Thu", status: "present" },
    { day: "Fri", status: "present" },
    { day: "Sat", status: "present" },
    { day: "Sun", status: "holiday" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "present":
        return "bg-green-500";
      case "absent":
        return "bg-red-500";
      case "holiday":
        return "bg-yellow-500";
      default:
        return "bg-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-indigo-700 flex justify-center items-center gap-2">
          <Calendar size={36} />
          Attendance Dashboard
        </h1>
        <p className="text-gray-600 mt-2">Track your daily and weekly attendance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-200">
          <div className="w-12 h-12 bg-green-500 text-white flex items-center justify-center rounded-full mb-3">
            <CheckCircle size={26} />
          </div>
          <h2 className="text-3xl font-bold">22</h2>
          <p className="text-gray-600">Days Present</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-200">
          <div className="w-12 h-12 bg-red-500 text-white flex items-center justify-center rounded-full mb-3">
            <XCircle size={26} />
          </div>
          <h2 className="text-3xl font-bold">3</h2>
          <p className="text-gray-600">Days Absent</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-200">
          <div className="w-12 h-12 bg-blue-500 text-white flex items-center justify-center rounded-full mb-3">
            <BarChart3 size={26} />
          </div>
          <h2 className="text-3xl font-bold">91%</h2>
          <p className="text-gray-600">This Month Attendance</p>
        </div>
      </div>

      {/* Today Attendance */}
      <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200 mb-10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Clock size={22} /> Today’s Attendance
        </h2>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Times */}
          <div className="flex flex-col gap-1">
            <p className="text-gray-600">Check-In Time:</p>
            <p className="text-xl font-semibold">{time.in || "-- : --"}</p>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-gray-600">Check-Out Time:</p>
            <p className="text-xl font-semibold">{time.out || "-- : --"}</p>
          </div>

          {/* Buttons */}
          {!checkedIn ? (
            <button
              onClick={handleCheckIn}
              className="px-6 py-2 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
            >
              Check In
            </button>
          ) : (
            <button
              onClick={handleCheckOut}
              className="px-6 py-2 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
            >
              Check Out
            </button>
          )}
        </div>
      </div>

      {/* Weekly Heatmap */}
      <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200">
        <h2 className="text-xl font-bold mb-4">Weekly Attendance</h2>

        <div className="grid grid-cols-7 gap-4">
          {weeklyStatus.map((item, index) => (
            <div key={index} className="text-center">
              <div
                className={`w-12 h-12 rounded-xl mx-auto ${getStatusColor(
                  item.status
                )}`}
              ></div>
              <p className="mt-2 text-sm font-medium text-gray-700">
                {item.day}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6 mt-6 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-green-500 inline-block rounded"></span>
            Present
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-red-500 inline-block rounded"></span>
            Absent
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-yellow-500 inline-block rounded"></span>
            Holiday
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Attendance;
