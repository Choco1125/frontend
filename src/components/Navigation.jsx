import React from 'react'

// Components
import {Navbar, Container, Nav} from 'react-bootstrap'
import {NavLink} from 'react-router'

function Navigation() {
  return (
    <Navbar expand="lg">
      <Container>
        <Navbar.Brand>Blog</Navbar.Brand>
        <Navbar.Toggle aria-controls="blog-navigation" />
        <Navbar.Collapse id="blog-navigation">
          <Nav className='me-auto'>
            <NavLink to='/' className="nav-link ">Home</NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigation
