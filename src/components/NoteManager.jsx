import React, { useState } from 'react';

function NoteManager({ initialNotes = [] }) {
  const [notes, setNotes] = useState(initialNotes);
  const [newNote, setNewNote] = useState('');
  const [error, setError] = useState('');

  const addNote = (e) => {
    e.preventDefault();
    const noteValue = parseFloat(newNote);
    
    if (isNaN(noteValue)) {
      setError('Veuillez entrer un nombre valide');
      return;
    }
    
    if (noteValue < 0 || noteValue > 20) {
      setError('La note doit être comprise entre 0 et 20');
      return;
    }

    setNotes([...notes, noteValue]);
    setNewNote('');
    setError('');
  };

  const removeNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  const calculateAverage = () => {
    if (notes.length === 0) return 0;
    const sum = notes.reduce((acc, note) => acc + note, 0);
    return (sum / notes.length).toFixed(2);
  };

  return (
    <div style={styles.noteManager}>
      <h2>Gestionnaire de Notes</h2>
      
      <form onSubmit={addNote}>
        <input
          type="number"
          step="0.25"
          min="0"
          max="20"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Entrez une note (0-20)"
        />
        <button type="submit">Ajouter</button>
      </form>
      
      {error && <p style={styles.error}>{error}</p>}
      
      <div style={styles.stats}>
        <h3>Statistiques</h3>
        <p>Nombre de notes : {notes.length}</p>
        <p>Moyenne : {calculateAverage()}/20</p>
      </div>
      
      <ul style={styles.noteList}>
        {notes.map((note, index) => (
          <li key={index}>
            Note {index + 1} : {note}/20
            <button onClick={() => removeNote(index)}>Supprimer</button>
          </li>
        ))}
      </ul>
      
      {notes.length === 0 && <p>Aucune note pour le moment</p>}
    </div>
  );
}

const styles = {
  noteManager: {
    border: '1px solid #ccc',
    padding: '20px',
    margin: '10px',
    borderRadius: '5px'
  },
  error: {
    color: 'red',
    fontSize: '14px'
  },
  stats: {
    backgroundColor: '#f5f5f5',
    padding: '10px',
    borderRadius: '5px',
    margin: '10px 0'
  },
  noteList: {
    listStyle: 'none',
    padding: 0
  }
};

export default NoteManager;