import React from 'react';
import { Container, Table, Badge } from 'react-bootstrap';

const MyApplications = () => {
  const applications = [
    {
      id: 1,
      internshipTitle: 'Software Development Intern',
      companyName: 'Google',
      status: 'shortlisted',
      appliedDate: '2024-11-01',
    },
    {
      id: 2,
      internshipTitle: 'Data Analyst Intern',
      companyName: 'Microsoft',
      status: 'under-review',
      appliedDate: '2024-10-28',
    },
  ];

  const getStatusBadge = (status) => {
    const variants = {
      applied: 'primary',
      'under-review': 'warning',
      shortlisted: 'info',
      accepted: 'success',
      rejected: 'danger',
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">My Applications</h2>

      <Table responsive hover>
        <thead>
          <tr>
            <th>Position</th>
            <th>Company</th>
            <th>Applied Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>{app.internshipTitle}</td>
              <td>{app.companyName}</td>
              <td>{app.appliedDate}</td>
              <td>{getStatusBadge(app.status)}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {applications.length === 0 && (
        <div className="text-center text-muted py-5">
          <i className="bi bi-inbox display-1"></i>
          <p className="mt-3">No applications yet</p>
        </div>
      )}
    </Container>
  );
};

export default MyApplications;
