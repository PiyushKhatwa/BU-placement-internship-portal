import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import InternshipDetails from './pages/student/InternshipDetails';
import MyApplications from './pages/student/MyApplications';
import CompanyDashboard from './pages/company/Dashboard';
import CompanyProfile from './pages/company/Profile';
import PostInternship from './pages/company/PostInternship';
import ManageApplications from './pages/company/ManageApplications';
import AdminDashboard from './pages/admin/Dashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageApprovals from './pages/admin/ManageApprovals';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Student Routes */}
              <Route
                path="/student/dashboard"
                element={
                  <PrivateRoute role="student">
                    <StudentDashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/student/profile"
                element={
                  <PrivateRoute role="student">
                    <StudentProfile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/student/internship/:id"
                element={
                  <PrivateRoute role="student">
                    <InternshipDetails />
                  </PrivateRoute>
                }
              />
              <Route
                path="/student/applications"
                element={
                  <PrivateRoute role="student">
                    <MyApplications />
                  </PrivateRoute>
                }
              />

              {/* Company Routes */}
              <Route
                path="/company/dashboard"
                element={
                  <PrivateRoute role="company">
                    <CompanyDashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/company/profile"
                element={
                  <PrivateRoute role="company">
                    <CompanyProfile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/company/post-internship"
                element={
                  <PrivateRoute role="company">
                    <PostInternship />
                  </PrivateRoute>
                }
              />
              <Route
                path="/company/applications"
                element={
                  <PrivateRoute role="company">
                    <ManageApplications />
                  </PrivateRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <PrivateRoute role="admin">
                    <AdminDashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <PrivateRoute role="admin">
                    <ManageUsers />
                  </PrivateRoute>
                }
              />
              <Route
                path="/admin/approvals"
                element={
                  <PrivateRoute role="admin">
                    <ManageApprovals />
                  </PrivateRoute>
                }
              />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
