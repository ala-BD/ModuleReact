import React, { useState } from 'react';

function ColorBox({ initialColor = '#ff0000' }) {
  const [color, setColor] = useState(initialColor);

  const generateRandomColor = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setColor(randomColor);
  };

  return (
    <div style={styles.container}>
      <div 
        style={{
          ...styles.colorBox,
          backgroundColor: color
        }}
      >
        <p>Couleur actuelle : {color}</p>
      </div>
      <button onClick={generateRandomColor}>
        Changer de couleur
      </button>
    </div>
  );
}

const styles = {
  container: {
    border: '1px solid #ccc',
    padding: '20px',
    margin: '10px',
    borderRadius: '5px',
    textAlign: 'center'
  },
  colorBox: {
    width: '200px',
    height: '200px',
    margin: '20px auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textShadow: '1px 1px 2px black',
    borderRadius: '10px',
    transition: 'background-color 0.3s'
  }
};

export default ColorBox;