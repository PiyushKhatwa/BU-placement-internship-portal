import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Dashboard = () => {
  const stats = {
    totalStudents: 150,
    totalCompanies: 25,
    totalInternships: 45,
    pendingApprovals: 8,
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Admin Dashboard</h2>
      <Row className="g-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-primary">{stats.totalStudents}</h3>
              <p className="text-muted mb-0">Total Students</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-success">{stats.totalCompanies}</h3>
              <p className="text-muted mb-0">Companies</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-info">{stats.totalInternships}</h3>
              <p className="text-muted mb-0">Internships</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-warning">{stats.pendingApprovals}</h3>
              <p className="text-muted mb-0">Pending Approvals</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
