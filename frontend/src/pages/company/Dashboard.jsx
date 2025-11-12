import React from 'react';
import { Container, Row, Col, Card, Button, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const stats = {
    totalInternships: 5,
    activeInternships: 3,
    totalApplications: 45,
    pendingReview: 12,
  };

  const recentInternships = [
    { id: 1, title: 'Software Intern', applications: 15, status: 'active' },
    { id: 2, title: 'Marketing Intern', applications: 10, status: 'active' },
  ];

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Company Dashboard</h2>
        <Button as={Link} to="/company/post-internship" variant="primary">
          <i className="bi bi-plus-circle me-2"></i>Post New Internship
        </Button>
      </div>

      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-primary">{stats.totalInternships}</h3>
              <p className="text-muted mb-0">Total Postings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-success">{stats.activeInternships}</h3>
              <p className="text-muted mb-0">Active</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-info">{stats.totalApplications}</h3>
              <p className="text-muted mb-0">Applications</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-warning">{stats.pendingReview}</h3>
              <p className="text-muted mb-0">Pending Review</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Header>
          <h5 className="mb-0">Recent Postings</h5>
        </Card.Header>
        <Card.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>Title</th>
                <th>Applications</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentInternships.map((intern) => (
                <tr key={intern.id}>
                  <td>{intern.title}</td>
                  <td>{intern.applications}</td>
                  <td><span className="badge bg-success">{intern.status}</span></td>
                  <td>
                    <Button size="sm" variant="outline-primary">View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Dashboard;
