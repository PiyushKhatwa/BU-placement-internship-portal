import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../../utils/api';

const Dashboard = () => {
  const [internships, setInternships] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    domain: '',
    location: '',
  });

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const [internshipsRes, statsRes] = await Promise.all([
        api.get('/internships/internships', { params: filters }),
        api.get('/applications/applications/stats'),
      ]);

      setInternships(internshipsRes.data.data.internships || []);
      setStats(statsRes.data.data.stats || {});
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Student Dashboard</h2>

      {/* Stats Cards */}
      {stats && (
        <Row className="g-3 mb-4">
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-primary">{stats.total || 0}</h3>
                <p className="text-muted mb-0">Total Applications</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-warning">{stats.applied || 0}</h3>
                <p className="text-muted mb-0">Pending</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-info">{stats.shortlisted || 0}</h3>
                <p className="text-muted mb-0">Shortlisted</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <h3 className="text-success">{stats.accepted || 0}</h3>
                <p className="text-muted mb-0">Accepted</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Filters */}
      <Card className="mb-4">
        <Card.Body>
          <Row className="g-3">
            <Col md={3}>
              <Form.Control
                type="text"
                name="search"
                placeholder="Search..."
                value={filters.search}
                onChange={handleFilterChange}
              />
            </Col>
            <Col md={3}>
              <Form.Select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
              >
                <option value="">All Types</option>
                <option value="internship">Internship</option>
                <option value="placement">Placement</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Control
                type="text"
                name="domain"
                placeholder="Domain..."
                value={filters.domain}
                onChange={handleFilterChange}
              />
            </Col>
            <Col md={3}>
              <Form.Control
                type="text"
                name="location"
                placeholder="Location..."
                value={filters.location}
                onChange={handleFilterChange}
              />
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Internships List */}
      <h4 className="mb-3">Available Opportunities</h4>
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <Row className="g-3">
          {internships.map((internship) => (
            <Col key={internship._id} md={6} lg={4}>
              <Card className="h-100 internship-card">
                <Card.Body>
                  <Card.Title>{internship.title}</Card.Title>
                  <div className="mb-2">
                    <i className="bi bi-building me-2"></i>
                    <strong>{internship.companyName}</strong>
                  </div>
                  <div className="mb-2">
                    <i className="bi bi-geo-alt me-2"></i>
                    {internship.location}
                  </div>
                  <div className="mb-3">
                    <span className="badge bg-primary me-2">
                      {internship.domain}
                    </span>
                    <span className="badge bg-secondary">
                      {internship.type}
                    </span>
                  </div>
                  <Button
                    as={Link}
                    to={`/student/internship/${internship._id}`}
                    variant="primary"
                    size="sm"
                    className="w-100"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
          {internships.length === 0 && (
            <Col>
              <div className="text-center py-5 text-muted">
                <i className="bi bi-inbox display-1"></i>
                <p className="mt-3">No internships found</p>
              </div>
            </Col>
          )}
        </Row>
      )}
    </Container>
  );
};

export default Dashboard;
