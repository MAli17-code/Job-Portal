import React, { useState, useEffect } from 'react';
import Navbar from './header';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    type: '',
    salary: '',
    description: ''
  });

  // Load jobs
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const response = await fetch('http://localhost:2030/api/jobs');
      const data = await response.json();
      setJobs(data);
    } catch (err) {
      alert('Failed to load jobs');
    }
  };

  // Add job
  const handleAddJob = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:2030/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob)
      });

      const data = await response.json();
      setJobs([...jobs, data]);
      setNewJob({
        title: '',
        company: '',
        location: '',
        type: '',
        salary: '',
        description: ''
      });
      setShowForm(false);
    } catch (err) {
      alert('Failed to add job');
    }
  };

  // Delete job
  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Delete this job?')) {
      try {
        await fetch(`http://localhost:2030/api/jobs/${jobId}`, {
          method: 'DELETE'
        });
        setJobs(jobs.filter(job => job._id !== jobId));
      } catch (err) {
        alert('Failed to delete job');
      }
    }
  };

  // Search jobs
  const handleSearch = () => {
    if (!searchTerm.trim()) {
      loadJobs();
      return;
    }

    const filtered = jobs.filter(job =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setJobs(filtered);
  };

  // Render job card
  const renderJobCard = (job) => {
    return (
      <div key={job._id} className="card">
        <h3>{job.title}</h3>
        <p>Company: {job.company}</p>
        <p>Location: {job.location}</p>
        <p>Type: {job.type}</p>
        <p>Salary: {job.salary}</p>
        <p>Description: {job.description}</p>
        <button className="btn" onClick={() => handleDeleteJob(job._id)}>Delete</button>
      </div>
    );
  };

  return (
    <div className="page">
      <header className="header">
        <Navbar />
      </header>
      <main className="main">
        <div className="search">
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyUp={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn" onClick={() => setShowForm(true)}>Add Job</button>
        </div>

        {showForm && (
          <div className="form">
            <h2>Add New Job</h2>
            <form onSubmit={handleAddJob}>
              <input
                type="text"
                placeholder="Title"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Company"
                value={newJob.company}
                onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={newJob.location}
                onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Type"
                value={newJob.type}
                onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Salary"
                value={newJob.salary}
                onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                required
              />
              <textarea
                placeholder="Description"
                value={newJob.description}
                onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                required
              />
              <div className="buttons">
                <button type="submit" className="btn">Add</button>
                <button type="button" className="btn" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="cards">
          {jobs.map(renderJobCard)}
        </div>
      </main>
    </div>
  );
}

export default Jobs; 