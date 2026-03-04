// src/components/EventDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Alert, Spinner } from 'react-bootstrap';
import { getAllEvents } from '../services/api';

const EventDetails = () => {
  const { name } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchEventDetails();
  }, [name]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      setError(false);
      
      // Récupérer tous les événements
      const events = await getAllEvents();
      // Trouver l'événement par son nom (encodé dans l'URL)
      const foundEvent = events.find(e => decodeURIComponent(e.name) === decodeURIComponent(name));
      
      if (foundEvent) {
        setEvent(foundEvent);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Erreur:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Chargement des détails...</p>
      </Container>
    );
  }

  if (error || !event) {
    return (
      <Container className="mt-5 text-center">
        <Alert variant="danger">
          <h2>❌ Event Not Found</h2>
          <p>L'événement "{decodeURIComponent(name)}" n'existe pas.</p>
        </Alert>
        <Link to="/events">
          <Button variant="primary">Back to Events</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={6}>
          <img 
            src={`/images/${event.img}`} 
            alt={event.name}
            className="img-fluid rounded"
            style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
          />
        </Col>
        <Col md={6}>
          <h1>{event.name}</h1>
          <hr />
          <p><strong>Description:</strong> {event.description}</p>
          <p><strong>Price:</strong> {event.price} TND</p>
          <p><strong>Tickets disponibles:</strong> {event.nbTickets}</p>
          <p><strong>Participants:</strong> {event.nbParticipants}</p>
          <p><strong>Like:</strong> {event.like ? "❤️" : "🤍"}</p>
          
          <div className="mt-4">
            <Link to="/events">
              <Button variant="secondary">← Back to Events</Button>
            </Link>
            <Link to={`/update-event/${event.id}`}>
              <Button variant="warning" className="ms-2">✏️ Edit Event</Button>
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default EventDetails;