import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <BSNavbar bg="primary" variant="dark" expand="lg" className="navbar-custom">
      <Container>
        <BSNavbar.Brand as={Link} to="/">
          <i className="bi bi-briefcase-fill me-2"></i>
          BU Placement Portal
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {!user ? (
              <>
                <Nav.Link as={Link} to="/">
                  Home
                </Nav.Link>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/signup">
                  Sign Up
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to={`/${user.role}/dashboard`}>
                  Dashboard
                </Nav.Link>
                {user.role === 'student' && (
                  <>
                    <Nav.Link as={Link} to="/student/applications">
                      My Applications
                    </Nav.Link>
                    <Nav.Link as={Link} to="/student/profile">
                      Profile
                    </Nav.Link>
                  </>
                )}
                {user.role === 'company' && (
                  <>
                    <Nav.Link as={Link} to="/company/post-internship">
                      Post Internship
                    </Nav.Link>
                    <Nav.Link as={Link} to="/company/applications">
                      Applications
                    </Nav.Link>
                    <Nav.Link as={Link} to="/company/profile">
                      Profile
                    </Nav.Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <>
                    <Nav.Link as={Link} to="/admin/users">
                      Manage Users
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/approvals">
                      Approvals
                    </Nav.Link>
                  </>
                )}
                <NavDropdown title={user.email} id="basic-nav-dropdown">
                  <NavDropdown.Item onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
