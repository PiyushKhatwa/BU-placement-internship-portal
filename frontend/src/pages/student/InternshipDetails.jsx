import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const InternshipDetails = () => {
  const { id } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  const internship = {
    title: 'Software Development Intern',
    companyName: 'Google',
    location: 'Bangalore',
    type: 'internship',
    domain: 'Software Development',
    description: 'Work on cutting-edge technologies...',
    requirements: 'Strong programming skills in Python/Java',
    stipend: { min: 50000, max: 75000 },
    duration: { value: 6, unit: 'months' },
    applicationDeadline: '2024-12-31',
  };

  const handleApply = () => {
    setShowModal(false);
    alert('Application submitted successfully!');
  };

  return (
    <Container className="py-4">
      <Button variant="link" onClick={() => window.history.back()}>
        <i className="bi bi-arrow-left me-2"></i>Back
      </Button>

      <Card className="mt-3">
        <Card.Body className="p-4">
          <Row>
            <Col md={8}>
              <h2>{internship.title}</h2>
              <h5 className="text-muted mb-3">{internship.companyName}</h5>
              
              <div className="mb-3">
                <span className="badge bg-primary me-2">{internship.type}</span>
                <span className="badge bg-secondary">{internship.domain}</span>
              </div>

              <div className="mb-3">
                <p><i className="bi bi-geo-alt me-2"></i>{internship.location}</p>
                <p><i className="bi bi-currency-rupee me-2"></i>₹{internship.stipend.min} - ₹{internship.stipend.max}/month</p>
                <p><i className="bi bi-clock me-2"></i>{internship.duration.value} {internship.duration.unit}</p>
              </div>

              <h5 className="mt-4">Description</h5>
              <p>{internship.description}</p>

              <h5 className="mt-4">Requirements</h5>
              <p>{internship.requirements}</p>
            </Col>

            <Col md={4}>
              <Card className="bg-light">
                <Card.Body>
                  <h6 className="mb-3">Application Deadline</h6>
                  <p className="fw-bold">{internship.applicationDeadline}</p>
                  <Button 
                    variant="primary" 
                    className="w-100"
                    onClick={() => setShowModal(true)}
                  >
                    Apply Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Apply for {internship.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Cover Letter</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Tell us why you're a great fit..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleApply}>
            Submit Application
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default InternshipDetails;
