// src/components/Event.jsx
import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Event = ({ event, onBook, onLike, onDelete }) => {
  return (
    <Card className={event.nbTickets === 0 ? "sold-out-card" : ""} style={{ height: '100%' }}>
      <Card.Img
        variant="top"
        src={`/images/${event.nbTickets === 0 ? 'sold_out.png' : event.img}`}
        alt={event.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body>
        <Card.Title>
          <Link to={`/events/${event.name}`}>
            {event.name}
          </Link>
        </Card.Title>
        <Card.Text>
          <strong>Price:</strong> {event.price} TND<br />
          <strong>Tickets:</strong> {event.nbTickets}<br />
          <strong>Participants:</strong> {event.nbParticipants}
        </Card.Text>
        <div className="d-flex gap-2 flex-wrap">
          <Button
            variant="primary"
            onClick={() => onBook(event.id)}
            disabled={event.nbTickets === 0}
            size="sm"
          >
            {event.nbTickets === 0 ? "Sold Out" : "Book"}
          </Button>
          
          <Button
            variant={event.like ? "danger" : "outline-danger"}
            onClick={() => onLike(event.id)}
            size="sm"
          >
            {event.like ? "❤️ Dislike" : "🤍 Like"}
          </Button>

          <Link to={`/update-event/${event.id}`}>
            <Button variant="warning" size="sm">
              ✏️ Edit
            </Button>
          </Link>

          <Button
            variant="danger"
            onClick={() => onDelete(event.id)}
            size="sm"
          >
            🗑️ Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Event;