import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axios from "axios";

const Work = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [jobs, setJobs] = useState([]);

  // Fetch jobs from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.log("Error fetching jobs:", err));
  }, []);

  // SEARCH + CATEGORY FILTER
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || job.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <Container className="py-10 min-h-screen bg-gray-50">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-2">
          🔍 Explore Work Opportunities
        </h1>
        <p className="text-gray-600 text-lg">
          Search IT Work + Local Skilled Worker Jobs
        </p>
      </div>

      <Row className="mb-6 justify-content-center">
        <Col md={4} sm={6} className="mb-3">
          <Form.Control
            type="text"
            placeholder="Search work, role, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400"
          />
        </Col>

        <Col md={3} sm={6}>
          <Form.Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400"
          >
            <option value="All">All Categories</option>
            <option value="Development">IT – Development</option>
            <option value="Design">UI/UX Design</option>
            <option value="Analytics">Data / Analytics</option>
            <option value="Local Work">Local Skilled Work</option>
          </Form.Select>
        </Col>
      </Row>

      <Row className="g-4">
        {filteredJobs.length === 0 && (
          <div className="text-center text-gray-500 py-10 text-xl">
            No work found. Try another search.
          </div>
        )}

        {filteredJobs.map((job) => (
          <Col key={job._id} lg={4} md={6} sm={12}>
            <div className="p-5 rounded-3xl shadow-md bg-white/80 border border-gray-200 hover:shadow-xl transition relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

              <h3 className="text-2xl font-bold text-indigo-700 mb-1">
                ⭐ {job.title}
              </h3>

              <p className="text-gray-800 font-medium mb-1">{job.company}</p>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>📍 {job.location}</span>
                <span>🕒 {job.type}</span>
              </div>

              <p className="text-indigo-600 font-semibold text-lg mb-3">
                💰 {job.salary}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">
                  {job.category}
                </span>
              </div>

              <Button variant="primary" className="w-full py-2 rounded-xl">
                Contact Employer
              </Button>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Work;
