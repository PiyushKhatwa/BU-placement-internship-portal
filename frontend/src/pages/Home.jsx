import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Home = () => {
  const [featuredInternships, setFeaturedInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedInternships();
  }, []);

  const fetchFeaturedInternships = async () => {
    try {
      const response = await api.get('/internships/internships/featured');
      setFeaturedInternships(response.data.data.internships || []);
    } catch (error) {
      console.error('Failed to fetch internships:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={8} className="mx-auto text-center">
              <h1 className="display-4 fw-bold mb-4">
                BU Placement & Internship Portal
              </h1>
              <p className="lead mb-4">
                Your gateway to exciting internship and placement opportunities at
                Bennett University
              </p>
              <div className="d-flex gap-3 justify-content-center">
                <Button
                  as={Link}
                  to="/signup"
                  variant="light"
                  size="lg"
                  className="px-4"
                >
                  Get Started
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-light"
                  size="lg"
                  className="px-4"
                >
                  Login
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Stats Section */}
      <Container className="my-5">
        <Row className="g-4">
          <Col md={3}>
            <div className="stat-card">
              <i className="bi bi-people-fill text-primary"></i>
              <h3>500+</h3>
              <p className="text-muted mb-0">Students</p>
            </div>
          </Col>
          <Col md={3}>
            <div className="stat-card">
              <i className="bi bi-building text-success"></i>
              <h3>50+</h3>
              <p className="text-muted mb-0">Companies</p>
            </div>
          </Col>
          <Col md={3}>
            <div className="stat-card">
              <i className="bi bi-briefcase text-warning"></i>
              <h3>100+</h3>
              <p className="text-muted mb-0">Internships</p>
            </div>
          </Col>
          <Col md={3}>
            <div className="stat-card">
              <i className="bi bi-award text-danger"></i>
              <h3>85%</h3>
              <p className="text-muted mb-0">Success Rate</p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Featured Internships */}
      <Container className="my-5">
        <h2 className="text-center mb-4">Featured Opportunities</h2>
        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <Row className="g-4">
            {featuredInternships.slice(0, 6).map((internship) => (
              <Col key={internship._id} md={6} lg={4}>
                <Card className="h-100 internship-card">
                  <Card.Body>
                    <Card.Title className="mb-3">{internship.title}</Card.Title>
                    <div className="mb-2">
                      <i className="bi bi-building me-2 text-muted"></i>
                      <strong>{internship.companyName}</strong>
                    </div>
                    <div className="mb-2">
                      <i className="bi bi-geo-alt me-2 text-muted"></i>
                      {internship.location}
                    </div>
                    <div className="mb-2">
                      <i className="bi bi-currency-rupee me-2 text-muted"></i>
                      {internship.stipend?.min
                        ? `₹${internship.stipend.min}${
                            internship.stipend.max
                              ? ` - ₹${internship.stipend.max}`
                              : ''
                          }/month`
                        : 'Unpaid'}
                    </div>
                    <div className="mb-3">
                      <span className="badge bg-primary">{internship.domain}</span>
                      <span className="badge bg-secondary ms-2">
                        {internship.type}
                      </span>
                    </div>
                    <Button
                      as={Link}
                      to="/login"
                      variant="primary"
                      className="w-100"
                    >
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* How It Works */}
      <Container className="my-5 py-5 bg-light rounded">
        <h2 className="text-center mb-5">How It Works</h2>
        <Row className="g-4">
          <Col md={4} className="text-center">
            <div className="mb-3">
              <i className="bi bi-person-plus-fill display-4 text-primary"></i>
            </div>
            <h4>1. Create Profile</h4>
            <p className="text-muted">
              Sign up and create your student or company profile
            </p>
          </Col>
          <Col md={4} className="text-center">
            <div className="mb-3">
              <i className="bi bi-search display-4 text-primary"></i>
            </div>
            <h4>2. Browse & Apply</h4>
            <p className="text-muted">
              Explore opportunities and apply to your dream positions
            </p>
          </Col>
          <Col md={4} className="text-center">
            <div className="mb-3">
              <i className="bi bi-check-circle-fill display-4 text-primary"></i>
            </div>
            <h4>3. Get Hired</h4>
            <p className="text-muted">
              Get selected and start your career journey
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
