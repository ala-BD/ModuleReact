// src/components/UpdateEvent.jsx
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Form, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { getAllEvents, editEvent } from '../services/api';

const UpdateEvent = () => {
  const { id } = useParams(); // Récupérer l'ID depuis l'URL
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // Charger les données de l'événement à modifier
  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      // Récupérer tous les événements et trouver celui avec l'ID correspondant
      const events = await getAllEvents();
      const event = events.find(e => e.id === parseInt(id));
      
      if (event) {
        // Remplir le formulaire avec les données existantes
        reset(event);
      } else {
        setError("Événement non trouvé");
      }
    } catch (err) {
      setError("Erreur lors du chargement de l'événement");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fonction appelée lors de la soumission du formulaire
  const onSubmit = async (data) => {
    try {
      // Préparer les données pour l'API
      const updatedEvent = {
        ...data,
        price: parseInt(data.price),
        nbTickets: parseInt(data.nbTickets),
        nbParticipants: parseInt(data.nbParticipants)
      };
      
      // Appel API pour modifier l'événement
      await editEvent(id, updatedEvent);
      
      // Rediriger vers la liste des événements
      navigate('/events');
    } catch (error) {
      console.error("Erreur lors de la modification:", error);
      alert("Erreur lors de la modification de l'événement");
    }
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Chargement de l'événement...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={() => navigate('/events')}>
          Retour aux événements
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header as="h2" className="text-center">
          Modifier l'événement
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            {/* Champ Nom */}
            <Form.Group className="mb-3">
              <Form.Label>Nom de l'événement *</Form.Label>
              <Form.Control
                type="text"
                {...register('name', { 
                  required: "Le nom est requis" 
                })}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {errors.name?.message}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Champ Description */}
            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                {...register('description', { 
                  required: "La description est requise",
                  minLength: {
                    value: 10,
                    message: "La description doit contenir au moins 10 caractères"
                  }
                })}
                isInvalid={!!errors.description}
              />
              <Form.Control.Feedback type="invalid">
                {errors.description?.message}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Champ Image */}
            <Form.Group className="mb-3">
              <Form.Label>Image (nom du fichier)</Form.Label>
              <Form.Control
                type="text"
                {...register('img')}
              />
            </Form.Group>

            {/* Champ Prix */}
            <Form.Group className="mb-3">
              <Form.Label>Prix (TND) *</Form.Label>
              <Form.Control
                type="number"
                {...register('price', { 
                  required: "Le prix est requis",
                  min: { value: 0, message: "Le prix doit être positif" }
                })}
                isInvalid={!!errors.price}
              />
              <Form.Control.Feedback type="invalid">
                {errors.price?.message}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Champ Nombre de tickets */}
            <Form.Group className="mb-3">
              <Form.Label>Nombre de tickets *</Form.Label>
              <Form.Control
                type="number"
                {...register('nbTickets', { 
                  required: "Le nombre de tickets est requis",
                  min: { value: 1, message: "Minimum 1 ticket" }
                })}
                isInvalid={!!errors.nbTickets}
              />
              <Form.Control.Feedback type="invalid">
                {errors.nbTickets?.message}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Champ Nombre de participants */}
            <Form.Group className="mb-3">
              <Form.Label>Nombre de participants</Form.Label>
              <Form.Control
                type="number"
                {...register('nbParticipants')}
                readOnly // En lecture seule car modifié par les réservations
              />
              <Form.Text className="text-muted">
                Modifié automatiquement lors des réservations
              </Form.Text>
            </Form.Group>

            {/* Champ Like */}
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Like"
                {...register('like')}
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit">
                ✅ Mettre à jour
              </Button>
              <Button variant="secondary" onClick={() => navigate('/events')}>
                ❌ Annuler
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default UpdateEvent;