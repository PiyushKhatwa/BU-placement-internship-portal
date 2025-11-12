import React from 'react';
import { Container, Table, Badge, Button } from 'react-bootstrap';

const ManageUsers = () => {
  const users = [
    { id: 1, email: 'student@bennett.edu.in', role: 'student', isActive: true },
    { id: 2, email: 'company@tech.com', role: 'company', isActive: true },
  ];

  return (
    <Container className="py-4">
      <h2 className="mb-4">Manage Users</h2>
      <Table responsive hover>
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.email}</td>
              <td><Badge bg="primary">{user.role}</Badge></td>
              <td><Badge bg={user.isActive ? 'success' : 'danger'}>
                {user.isActive ? 'Active' : 'Inactive'}
              </Badge></td>
              <td>
                <Button size="sm" variant="outline-danger">Deactivate</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default ManageUsers;
