import React, { useState } from 'react';

function ListManager({ initialItems = [], placeholder = "Ajouter un élément" }) {
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newItem.trim()) {
      setItems([...items, newItem.trim()]);
      setNewItem('');
    }
  };

  const removeItem = (indexToRemove) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div style={styles.listManager}>
      <h2>Gestionnaire de Liste</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder={placeholder}
        />
        <button type="submit">Ajouter</button>
      </form>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeItem(index)}>❌</button>
          </li>
        ))}
      </ul>
      
      {items.length === 0 && <p>La liste est vide</p>}
    </div>
  );
}

const styles = {
  listManager: {
    border: '1px solid #ccc',
    padding: '20px',
    margin: '10px',
    borderRadius: '5px'
  }
};

export default ListManager;