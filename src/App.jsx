import React from 'react';
import Counter from './components/Counter';
import ListManager from './components/ListManager';
import ColorBox from './components/ColorBox';
import NoteManager from './components/NoteManager';
import TodoList from './components/TodoList';

function App() {
  return (
    <div style={styles.app}>
      <h1 style={styles.mainTitle}>📚 Atelier : State et Props</h1>
      
      <div style={styles.grid}>
        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Exercice 1 : Compteur</h2>
          <Counter initialCount={10} step={5} />
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Exercice 2 : Liste dynamique</h2>
          <ListManager 
            initialItems={['React', 'Angular', 'VueJs']} 
            placeholder="Ajouter un framework..."
          />
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Exercice 3 : Boîte de couleur</h2>
          <ColorBox initialColor="#3498db" />
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Exercice 4 : Gestionnaire de notes</h2>
          <NoteManager initialNotes={[15, 12, 18, 8]} />
        </section>

        <section style={{...styles.card, gridColumn: 'span 2'}}>
          <h2 style={styles.sectionTitle}>Exercice 5 : Todo List avec priorités</h2>
          <TodoList 
            initialTasks={[
              { id: 1, name: 'Apprendre React', priority: 'Haute', completed: false },
              { id: 2, name: 'Faire les exercices', priority: 'Haute', completed: false },
              { id: 3, name: 'Réviser les props', priority: 'Moyenne', completed: true }
            ]}
          />
        </section>
      </div>
    </div>
  );
}

const styles = {
  app: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '30px 20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#1a1a1a',  // Fond sombre pour mieux voir
    minHeight: '100vh',
    color: '#fff'  // Texte blanc par défaut
  },
  mainTitle: {
    textAlign: 'center',
    color: '#fff',
    fontSize: '2.5rem',
    marginBottom: '40px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    padding: '20px',
    backgroundColor: '#2c3e50',
    borderRadius: '15px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
    gap: '25px'
  },
  card: {
    backgroundColor: '#2c3e50',  // Fond sombre pour les cartes
    padding: '25px',
    borderRadius: '15px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
    border: '1px solid #34495e',
    transition: 'transform 0.2s, box-shadow 0.2s',
    color: '#010607'  // Texte clair
  },
  sectionTitle: {
    color: '#3498db',
    borderBottom: '2px solid #3498db',
    paddingBottom: '10px',
    marginTop: 0,
    marginBottom: '20px',
    fontSize: '1.5rem'
  }
};

export default App;