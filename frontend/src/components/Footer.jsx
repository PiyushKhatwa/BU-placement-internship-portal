import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer-custom mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h5>
              <i className="bi bi-briefcase-fill me-2"></i>
              BU Placement Portal
            </h5>
            <p className="text-muted">
              Connecting Bennett University students with internship and placement
              opportunities.
            </p>
          </Col>
          <Col md={4}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-white-50 text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/login" className="text-white-50 text-decoration-none">
                  Login
                </a>
              </li>
              <li>
                <a href="/signup" className="text-white-50 text-decoration-none">
                  Sign Up
                </a>
              </li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact</h5>
            <p className="text-muted">
              <i className="bi bi-envelope me-2"></i>
              placement@bennett.edu.in
              <br />
              <i className="bi bi-phone me-2"></i>
              +91 1234567890
            </p>
          </Col>
        </Row>
        <hr className="text-white-50" />
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-muted">
              &copy; 2024 Bennett University. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
