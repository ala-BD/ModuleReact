// src/components/Events.jsx
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Event from './Event';
import { getAllEvents, deleteEvent } from '../services/api'; // Importer les services API

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [bookingMessage, setBookingMessage] = useState({ show: false, eventName: '' });
  const [error, setError] = useState(null);

  // Charger les événements depuis l'API au montage du composant
  useEffect(() => {
    fetchEvents();
    setShowWelcome(true);

    return () => {
      console.log('Component Events démonté');
    };
  }, []);

  // Fonction pour récupérer les événements depuis l'API
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getAllEvents(); // Appel API
      setEvents(data);
      setError(null);
    } catch (err) {
      setError("Erreur lors du chargement des événements");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Timer pour le message de bienvenue
  useEffect(() => {
    if (showWelcome) {
      const timer = setTimeout(() => {
        setShowWelcome(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  // Timer pour le message de réservation
  useEffect(() => {
    if (bookingMessage.show) {
      const timer = setTimeout(() => {
        setBookingMessage({ show: false, eventName: '' });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [bookingMessage.show]);

  // Gérer la réservation d'un événement
  const handleBookEvent = async (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (event && event.nbTickets > 0) {
      // Mettre à jour localement (dans une vraie app, on ferait un PUT)
      setEvents(prevEvents =>
        prevEvents.map(event => {
          if (event.id === eventId) {
            setBookingMessage({ show: true, eventName: event.name });
            return {
              ...event,
              nbParticipants: event.nbParticipants + 1,
              nbTickets: event.nbTickets - 1
            };
          }
          return event;
        })
      );
    }
  };

  // Gérer le like d'un événement
  const handleLikeEvent = (eventId) => {
    setEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === eventId ? { ...event, like: !event.like } : event
      )
    );
  };

  // Gérer la suppression d'un événement
  const handleDeleteEvent = async (eventId) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
      try {
        await deleteEvent(eventId); // Appel API pour supprimer
        setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId)); // Mettre à jour l'état local
        alert("Événement supprimé avec succès !");
      } catch (err) {
        alert("Erreur lors de la suppression");
        console.error(err);
      }
    }
  };

  // Afficher un message de chargement
  if (loading) return (
    <Container className="mt-4 text-center">
      <h2>Chargement des événements...</h2>
    </Container>
  );

  // Afficher un message d'erreur
  if (error) return (
    <Container className="mt-4">
      <Alert variant="danger">{error}</Alert>
    </Container>
  );

  return (
    <Container className="mt-4">
      {showWelcome && (
        <Alert variant="info" className="text-center">
          Hey welcome to Esprit Events.
        </Alert>
      )}

      {bookingMessage.show && (
        <Alert variant="success" className="text-center">
          You have booked an event: {bookingMessage.eventName}
        </Alert>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-center">Events</h1>
        <Link to="/add-event">
          <Button variant="success">➕ Add New Event</Button>
        </Link>
      </div>

      <Row>
        {events.map(event => (
          <Col key={event.id} md={4} className="mb-4">
            <Event
              event={event}
              onBook={handleBookEvent}
              onLike={handleLikeEvent}
              onDelete={handleDeleteEvent} // Passer la fonction de suppression
            />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Events;