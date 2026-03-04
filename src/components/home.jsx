import { Button } from "react-bootstrap";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();
    return (
        <div className="text-center mt-5">
            <br />
            <br />
            <h1>Welcome to the Home Page</h1>
            <p>This is the home page of our React application.</p>



            <a href="/events" className="btn btn-primary mt-3">Go to Events</a>

            <Button variant="primary" className="mt-3" onClick={()=>navigate('/events')}>
                Go to Events
            </Button>


        </div>
    );
}


