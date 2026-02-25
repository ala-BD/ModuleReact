import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import Event from './Event';
import eventsData from '../events.json';  // ✅ Chemin correct

const Events = () => {
  const [events, setEvents] = useState([]);
  const [showWelcome, setShowWelcome] = useState(false);
  const [bookingMessage, setBookingMessage] = useState({ show: false, eventName: '' });

  useEffect(() => {
    console.log('Component Events monté');
    setEvents(eventsData);
    setShowWelcome(true);

    return () => {
      console.log('Component Events démonté');
    };
  }, []);

  useEffect(() => {
    if (showWelcome) {
      const timer = setTimeout(() => {
        setShowWelcome(false);
        console.log('Message de bienvenue caché après 3 secondes');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  useEffect(() => {
    if (bookingMessage.show) {
      const timer = setTimeout(() => {
        setBookingMessage({ show: false, eventName: '' });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [bookingMessage.show]);

  const handleBookEvent = (eventId) => {
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId && event.nbTickets > 0) {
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
  };

  const handleLikeEvent = (eventId) => {
    setEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === eventId ? { ...event, like: !event.like } : event
      )
    );
  };

  return (
    <Container className="mt-4">
      {showWelcome && (
        <Alert variant="info" className="text-center">
          Hey welcome to Esprit Events.
        </Alert>
      )}

      {bookingMessage.show && (
        <Alert variant="success" className="text-center">
          You have booked an event.
        </Alert>
      )}

      <h1 className="text-center mb-4">Events</h1>

      <Row>
        {events.map(event => (
          <Col key={event.id} md={4}>
            <Event
              event={event}
              onBook={handleBookEvent}
              onLike={handleLikeEvent}
            />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Events;