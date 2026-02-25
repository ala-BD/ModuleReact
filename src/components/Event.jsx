import React from 'react';
import { Card, Button } from 'react-bootstrap';

const Event = ({ event, onBook, onLike }) => {
  return (
    <Card className={event.nbTickets === 0 ? "sold-out-card" : ""}>
      <Card.Img
        variant="top"
        src={`/images/${event.nbTickets === 0 ? 'sold_out.png' : event.img}`}
        alt={event.name}
      />
      <Card.Body>
        <Card.Title>{event.name}</Card.Title>
        <Card.Text>
          Price: {event.price}<br />
          Number of tickets: {event.nbTickets}<br />
          Number of participants: {event.nbParticipants}
        </Card.Text>
        <Button
          variant="primary"
          onClick={() => onBook(event.id)}
          disabled={event.nbTickets === 0}
          className="me-2"
        >
          {event.nbTickets === 0 ? "Sold Out" : "Book an event"}
        </Button>
        <Button
          variant={event.like ? "danger" : "primary"}
          onClick={() => onLike(event.id)}
        >
          {event.like ? "Dislike" : "Like"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Event;