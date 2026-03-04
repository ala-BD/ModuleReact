// src/components/NavigationBar.jsx
import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const NavigationBar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          🎪 Event Management
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={NavLink} 
              to="/"
              style={({ isActive }) => ({ 
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? 'white' : 'lightgray'
              })}
            >
              🏠 Home
            </Nav.Link>
            <Nav.Link 
              as={NavLink} 
              to="/events"
              style={({ isActive }) => ({ 
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? 'white' : 'lightgray'
              })}
            >
              📅 Events
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={NavLink} to="/add-event">
              <Button variant="success" size="sm">
                ➕ Add New Event
              </Button>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;