
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API = "http://localhost:9000/api/admin";

function AdminDashboard() {

  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [teacherTab, setTeacherTab] = useState("pending");

  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [pendingTeachers, setPendingTeachers] = useState([]);

  const config = {
    withCredentials: true
  };

  // Get All Students
  const getStudents = async () => {
    try {
      const res = await axios.get(
        `${API}/getall-student/`,
        config
      );

      setStudents(res.data.student || []);

    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  // Get All Teachers
  const getTeachers = async () => {
    try {
      const res = await axios.get(
        `${API}/getall-teacher/`,
        config
      );

      setTeachers(res.data.teacher || []);

    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  // Get Pending Teachers
  const getPendingTeachers = async () => {
    try {
      const res = await axios.get(
        `${API}/pending-teacher`,
        config
      );

      setPendingTeachers(res.data.teacher || []);

    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  // Load Data
  useEffect(() => {
    getStudents();
    getTeachers();
    getPendingTeachers();
  }, []);

  // Delete Student
  const handleDeleteStudent = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `${API}/deleteuser/${id}`,
        config
      );

      alert("Student deleted successfully");

      getStudents();

    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  // Approve Teacher
  const handleApprove = async (id) => {

    try {

      await axios.put(
        `${API}/approve-teacher/${id}`,
        {},
        config
      );

      alert("Teacher approved successfully");

      getTeachers();
      getPendingTeachers();

    } catch (error) {
      alert(error.response?.data?.message || "Approve failed");
    }
  };

  // Reject Teacher
  const handleReject = async (id) => {

    const confirmReject = window.confirm(
      "Are you sure you want to reject this teacher?"
    );

    if (!confirmReject) return;

    try {

      await axios.put(
        `${API}/reject-teacher/${id}`,
        {},
        config
      );

      alert("Teacher rejected successfully");

      getTeachers();
      getPendingTeachers();

    } catch (error) {
      alert(error.response?.data?.message || "Reject failed");
    }
  };

  // Logout
  const handleLogout = () => {
    navigate("/admin-login");
  };

  // Approved Students
  const approvedStudents = students.filter(
    (student) => student.status === "approve"
  );

  // Approved Teachers
  const approvedTeachers = teachers.filter(
    (teacher) => teacher.status === "approve"
  );

  // Rejected Teachers
  const rejectedTeachers = teachers.filter(
    (teacher) => teacher.status === "rejected"
  );

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Students",
      number: students.length,
      icon: "🎓"
    },
    {
      title: "Total Teachers",
      number: teachers.length,
      icon: "👨‍🏫"
    },
    {
      title: "Pending Approvals",
      number: pendingTeachers.length,
      icon: "⏳"
    },
    {
      title: "Approved Teachers",
      number: approvedTeachers.length,
      icon: "✅"
    },
    {
      title: "Rejected Teachers",
      number: rejectedTeachers.length,
      icon: "❌"
    }
  ];

  // Selected Teacher List
  const displayedTeachers =
    teacherTab === "pending"
      ? pendingTeachers
      : teacherTab === "approved"
      ? approvedTeachers
      : rejectedTeachers;

  return (

    <div className="admin-container">

      {/* Sidebar */}

      <aside className="admin-sidebar">

        <h2>LearnHub</h2>

        <p className="menu-title">MAIN MENU</p>

        <button
          className={
            activeMenu === "dashboard"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() => setActiveMenu("dashboard")}
        >
          📊 Dashboard
        </button>

        <button
          className={
            activeMenu === "students"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() => {
            setActiveMenu("students");
            getStudents();
          }}
        >
          🎓 Students
        </button>

        <button
          className={
            activeMenu === "teachers"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() => {
            setActiveMenu("teachers");
            getTeachers();
            getPendingTeachers();
          }}
        >
          👨‍🏫 Teachers
        </button>

        <button
          className="menu-item logout"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </aside>

      {/* Main Content */}

      <main className="admin-main">

        {/* Header */}

        <header className="admin-header">

          <div>

            <h1>
              {activeMenu === "dashboard" && "Admin Dashboard"}
              {activeMenu === "students" && "Students"}
              {activeMenu === "teachers" && "Teachers"}
            </h1>

            <p>Welcome back, Admin!</p>

          </div>

          <div className="admin-profile">

            <span>👤</span>

            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>

          </div>

        </header>

        {/* Dashboard Section */}

        {activeMenu === "dashboard" && (

          <section>

            <h3 className="section-title">
              Overview
            </h3>

            <div className="stats-grid">

              {stats.map((item, index) => (

                <div className="stat-card" key={index}>

                  <div className="stat-icon">
                    {item.icon}
                  </div>

                  <p>{item.title}</p>

                  <h2>{item.number}</h2>

                </div>

              ))}

            </div>

          </section>

        )}

        {/* Students Section */}

        {activeMenu === "students" && (

          <section className="content-section">

            <div className="student-summary">

              <div>
                <p>Approved Students</p>
                <h2>{approvedStudents.length}</h2>
              </div>

              <span>🎓</span>

            </div>

            <h3 className="section-title">
              Approved Student List
            </h3>

            <div className="table-scroll">

              <table>

                <thead>
                  <tr>
                    <th>SL No.</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {approvedStudents.length > 0 ? (

                    approvedStudents.map((student, index) => (

                      <tr key={student._id}>

                        <td>{index + 1}</td>

                        <td>{student.name}</td>

                        <td>{student.email}</td>

                        <td>
                          <span className="status approved">
                            Approved
                          </span>
                        </td>

                        <td>

                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDeleteStudent(student._id)
                            }
                          >
                            Delete
                          </button>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="5">
                        No approved students found
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </section>

        )}

        {/* Teachers Section */}

        {activeMenu === "teachers" && (

          <section className="content-section">

            <h3 className="section-title">
              Teacher Management
            </h3>

            {/* Teacher Tabs */}

            <div className="teacher-tabs">

              <button
                className={
                  teacherTab === "pending"
                    ? "tab active-tab"
                    : "tab"
                }
                onClick={() => setTeacherTab("pending")}
              >
                Pending ({pendingTeachers.length})
              </button>

              <button
                className={
                  teacherTab === "approved"
                    ? "tab active-tab"
                    : "tab"
                }
                onClick={() => setTeacherTab("approved")}
              >
                Approved ({approvedTeachers.length})
              </button>

              <button
                className={
                  teacherTab === "rejected"
                    ? "tab active-tab"
                    : "tab"
                }
                onClick={() => setTeacherTab("rejected")}
              >
                Rejected ({rejectedTeachers.length})
              </button>

            </div>

            {/* Teacher Table */}

            <div className="table-scroll">

              <table>

                <thead>

                  <tr>
                    <th>SL No.</th>
                    <th>Teacher Name</th>
                    <th>Email</th>
                    <th>Status</th>

                    {teacherTab === "pending" && (
                      <th>Action</th>
                    )}

                  </tr>

                </thead>

                <tbody>

                  {displayedTeachers.length > 0 ? (

                    displayedTeachers.map((teacher, index) => (

                      <tr key={teacher._id}>

                        <td>{index + 1}</td>

                        <td>{teacher.name}</td>

                        <td>{teacher.email}</td>

                        <td>

                          <span className={`status ${teacher.status}`}>
                            {teacher.status}
                          </span>

                        </td>

                        {teacherTab === "pending" && (

                          <td className="action-buttons">

                            <button
                              className="approve-btn"
                              onClick={() =>
                                handleApprove(teacher._id)
                              }
                            >
                              Approve
                            </button>

                            <button
                              className="reject-btn"
                              onClick={() =>
                                handleReject(teacher._id)
                              }
                            >
                              Reject
                            </button>

                          </td>

                        )}

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan={
                          teacherTab === "pending" ? 5 : 4
                        }
                      >
                        No teachers found
                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </section>

        )}

      </main>

    </div>

  );

}

export default AdminDashboard;
