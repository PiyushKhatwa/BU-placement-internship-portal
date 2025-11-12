import React from 'react';
import { Container, Table, Badge, Button, ButtonGroup } from 'react-bootstrap';

const ManageApplications = () => {
  const applications = [
    {
      id: 1,
      studentName: 'John Doe',
      internshipTitle: 'Software Intern',
      status: 'applied',
      appliedDate: '2024-11-05',
    },
    {
      id: 2,
      studentName: 'Jane Smith',
      internshipTitle: 'Marketing Intern',
      status: 'shortlisted',
      appliedDate: '2024-11-03',
    },
  ];

  const handleStatusUpdate = (id, status) => {
    alert(`Application ${id} status updated to: ${status}`);
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Manage Applications</h2>

      <Table responsive hover>
        <thead>
          <tr>
            <th>Student</th>
            <th>Position</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>{app.studentName}</td>
              <td>{app.internshipTitle}</td>
              <td>{app.appliedDate}</td>
              <td>
                <Badge bg="primary">{app.status}</Badge>
              </td>
              <td>
                <ButtonGroup size="sm">
                  <Button
                    variant="success"
                    onClick={() => handleStatusUpdate(app.id, 'shortlisted')}
                  >
                    Shortlist
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleStatusUpdate(app.id, 'rejected')}
                  >
                    Reject
                  </Button>
                </ButtonGroup>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default ManageApplications;
