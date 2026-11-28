import { Navbar,NavbarBrand,Nav,Container,Offcanvas } from "react-bootstrap";
import { Link } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <Navbar expand="lg" bg="light" className="p-3 sticky-top">

        <Container>
           <NavbarBrand className="fw-bold text-primary">
              Shimoni Get Away Homes
               </NavbarBrand>

                   <Navbar.Toggle aria-controls="offcanvasNavbar" />
<Navbar.Offcanvas
  id="offcanvasNavbar"
  aria-labelledby="offcanvasNavbarLabel"
  placement="start" 
>
  <Offcanvas.Header closeButton>
    <Offcanvas.Title id="offcanvasNavbarLabel">
      Menu
    </Offcanvas.Title>
  </Offcanvas.Header>

  <Offcanvas.Body>
    <Nav className="justify-content-end flex-grow-1">
      <Link to="/property-overview" className="nav-link">Property Overview</Link>
      <Link to="#" className="nav-link">Photos and Media</Link>
      <Link to="/amenitiesForm" className="nav-link">Amenities</Link>
      <Link to="#" className="nav-link">Pricing</Link>
      <Link to="#" className="nav-link">Availability & Calendar</Link>
      <Link to="#" className="nav-link">Booking Management</Link>
      <Link to="#" className="nav-link">Cleaning & Maintenance</Link>
      <Link to="#" className="nav-link">Guest Communication</Link>
      <Link to="/client-reviews" className="nav-link">Reviews</Link>
      <Link to="#" className="nav-link">Property Performance</Link>


    </Nav>
  </Offcanvas.Body>
</Navbar.Offcanvas>
        </Container>

    </Navbar>
  )
}

export default AdminNavbar