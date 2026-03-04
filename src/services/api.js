// src/services/api.js
import axios from "axios";

// URL de base de l'API
const API_URL = "http://localhost:3001/events";

/**
 * Récupère tous les événements ou un événement spécifique
 * @param {string|number} id - ID de l'événement (optionnel)
 */
export const getAllEvents = async (id) => {
  id = id || "";
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data; // Retourne directement les données
  } catch (error) {
    console.error("Erreur lors de la récupération:", error);
    throw error;
  }
};

/**
 * Ajoute un nouvel événement
 * @param {object} event - Données de l'événement
 */
export const addEvent = async (event) => {
  try {
    const response = await axios.post(API_URL, event);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de l'ajout:", error);
    throw error;
  }
};

/**
 * Modifie un événement existant
 * @param {string|number} id - ID de l'événement
 * @param {object} event - Nouvelles données
 */
export const editEvent = async (id, event) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, event);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la modification:", error);
    throw error;
  }
};

/**
 * Supprime un événement
 * @param {string|number} id - ID de l'événement
 */
export const deleteEvent = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la suppression:", error);
    throw error;
  }
};