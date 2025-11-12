import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <Container className="text-center py-5">
      <div className="py-5">
        <h1 className="display-1 fw-bold">404</h1>
        <h2 className="mb-4">Page Not Found</h2>
        <p className="lead text-muted mb-4">
          The page you're looking for doesn't exist.
        </p>
        <Button as={Link} to="/" variant="primary" size="lg">
          Go Home
        </Button>
      </div>
    </Container>
  );
};

export default NotFound;
