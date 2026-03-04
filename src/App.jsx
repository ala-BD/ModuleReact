import React from 'react';
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './components/home';
import Events from './components/Events';
import EventDetails from './components/EventDetails';
import AddEvent from './components/AddEvent';
import UpdateEvent from './components/UpdateEvent';
import NavigationBar from './components/NavigationBar';

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      {/* Ajouter un padding-top pour compenser la navbar fixed */}
      <div style={{ paddingTop: '70px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:name" element={<EventDetails />} />
          <Route path="/add-event" element={<AddEvent />} />
          <Route path="/update-event/:id" element={<UpdateEvent />} />
          <Route path="*" element={
            <div className="text-center mt-5">
              <h1>404 - Page not found</h1>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;