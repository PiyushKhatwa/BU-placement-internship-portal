import React from 'react';
import { Container, Table, Button, ButtonGroup } from 'react-bootstrap';

const ManageApprovals = () => {
  const pending = [
    { id: 1, type: 'company', name: 'TechCorp', date: '2024-11-01' },
    { id: 2, type: 'internship', name: 'Software Intern at Google', date: '2024-11-05' },
  ];

  return (
    <Container className="py-4">
      <h2 className="mb-4">Pending Approvals</h2>
      <Table responsive hover>
        <thead>
          <tr>
            <th>Type</th>
            <th>Name</th>
            <th>Submitted Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pending.map((item) => (
            <tr key={item.id}>
              <td><span className="badge bg-info">{item.type}</span></td>
              <td>{item.name}</td>
              <td>{item.date}</td>
              <td>
                <ButtonGroup size="sm">
                  <Button variant="success">Approve</Button>
                  <Button variant="danger">Reject</Button>
                </ButtonGroup>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default ManageApprovals;
