// src/components/AddEvent.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { addEvent } from '../services/api';

const AddEvent = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  // Fonction appelée lors de la soumission du formulaire
  const onSubmit = async (data) => {
    try {
      // Préparer les données pour l'API
      const newEvent = {
        ...data,
        img: data.img || "default-event.jpg", // Image par défaut
        like: false,
        nbParticipants: 0,
        // Convertir les champs numériques
        price: parseInt(data.price),
        nbTickets: parseInt(data.nbTickets)
      };
      
      // Appel API pour ajouter l'événement
      await addEvent(newEvent);
      
      // Rediriger vers la liste des événements
      navigate('/events');
    } catch (error) {
      console.error("Erreur lors de l'ajout:", error);
      alert("Erreur lors de l'ajout de l'événement");
    }
  };

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header as="h2" className="text-center">
          Ajouter un nouvel événement
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            {/* Champ Nom */}
            <Form.Group className="mb-3">
              <Form.Label>Nom de l'événement *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ex: Festival international de Carthage"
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
                placeholder="Description de l'événement..."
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
                placeholder="event.jpg (laisser vide pour l'image par défaut)"
                {...register('img')}
              />
              <Form.Text className="text-muted">
                Ex: event1.jpg, festival.jpg (les images doivent être dans le dossier public/images/)
              </Form.Text>
            </Form.Group>

            {/* Champ Prix */}
            <Form.Group className="mb-3">
              <Form.Label>Prix (TND) *</Form.Label>
              <Form.Control
                type="number"
                placeholder="30"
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
                placeholder="10"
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

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit">
                ✅ Ajouter l'événement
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

export default AddEvent;