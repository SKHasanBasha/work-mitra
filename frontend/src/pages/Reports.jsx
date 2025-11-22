import React, { useState } from "react";
import Footer from "../components/Footer";  
import {
  TrendingUp,
  Users,
  Briefcase,
  CheckCircle,
  XCircle,
  BarChart3,
  Clock,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Navbar from "../components/Navbar";

const Reports = () => {
  const [filter, setFilter] = useState("Weekly");

  // Sample data converted for Recharts
  const chartData = {
    Weekly: [
      { label: "Mon", value: 40 },
      { label: "Tue", value: 70 },
      { label: "Wed", value: 90 },
      { label: "Thu", value: 60 },
      { label: "Fri", value: 80 },
      { label: "Sat", value: 50 },
    ],
    Monthly: [
      { label: "Week 1", value: 20 },
      { label: "Week 2", value: 40 },
      { label: "Week 3", value: 60 },
      { label: "Week 4", value: 30 },
      { label: "Week 5", value: 90 },
      { label: "Week 6", value: 70 },
    ],
    Yearly: [
      { label: "Jan", value: 10 },
      { label: "Feb", value: 50 },
      { label: "Mar", value: 80 },
      { label: "Apr", value: 100 },
      { label: "May", value: 60 },
      { label: "Jun", value: 40 },
    ],
  };

  const jobStats = {
    totalJobs: 42,
    shortlisted: 8,
    rejected: 4,
    localWorkJobs: 14,
    profileViews: 89,
  };

  const stats = [
    {
      label: "Total Jobs Applied",
      value: jobStats.totalJobs,
      color: "from-indigo-500 to-purple-500",
      icon: <Briefcase size={28} />,
    },
    {
      label: "Profile Views",
      value: jobStats.profileViews,
      color: "from-violet-500 to-pink-500",
      icon: <Users size={28} />,
    },
    {
      label: "Shortlisted",
      value: jobStats.shortlisted,
      color: "from-green-500 to-emerald-500",
      icon: <CheckCircle size={28} />,
    },
    {
      label: "Rejected",
      value: jobStats.rejected,
      color: "from-red-500 to-orange-500",
      icon: <XCircle size={28} />,
    },
    {
      label: "Local Work Jobs",
      value: jobStats.localWorkJobs,
      color: "from-blue-500 to-cyan-500",
      icon: <TrendingUp size={28} />,
    },
  ];

  const activities = [
    "You applied for Frontend Developer - TechNova",
    "Shortlisted for Data Analyst - InsightIQ",
    "New local work request: Electrical Repair",
    "Profile viewed 5 times today",
    "You applied for Mason (Local Work)",
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-indigo-700 flex justify-center items-center gap-2">
          <BarChart3 size={36} />
          Reports & Analytics
        </h1>
        <p className="text-lg text-gray-600 mt-1">
          Insights based on your IT + Local Work Job Activities
        </p>
      </div>

      {/* Filter */}
      <div className="flex justify-center mb-8">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-white shadow px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400"
        >
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-3xl shadow-md border border-gray-200 
            hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <div
              className={`w-12 h-12 mb-3 rounded-full flex items-center justify-center 
              bg-gradient-to-r ${stat.color} text-white`}
            >
              {stat.icon}
            </div>

            <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
            <p className="text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Modern Bar Chart using Recharts */}
      <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200 mb-10">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-5">
          <Clock size={22} /> Activity Chart ({filter})
        </h2>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData[filter]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip
                wrapperStyle={{ borderRadius: 10 }}
                contentStyle={{ borderRadius: 10 }}
              />
              <Bar
                dataKey="value"
                fill="#6366F1" // Tailwind Indigo-500
                radius={[12, 12, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <ul className="space-y-3">
          {activities.map((activity, i) => (
            <li
              key={i}
              className="p-4 bg-gray-100 border border-gray-200 rounded-xl 
              hover:bg-gray-200 transition cursor-pointer shadow-sm"
            >
              {activity}
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </div>
  );
};

export default Reports;
