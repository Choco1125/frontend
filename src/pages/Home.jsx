import React, { useState } from 'react'

//components
import Navigation from '../components/Navigation'
import { Container, Row, Col, Form, } from 'react-bootstrap'
import Post from './../components/home/Post'

// API calls
import { fetchPosts } from './../services/posts'

//hooks
import { usePosts } from './../hooks/usePosts'

function Home() {
  const [search, setSearch] = useState('')

  const posts = usePosts({search});

  const handleChangeSearch = (event) => {
    const searchTerm = event.target.value;

    setSearch(searchTerm);
  }

  return (
    <>
      <Navigation />
      <Container>
        <h1>Home</h1>
        <Row>
          <Col>
            <Form.Control type="search" placeholder="Search posts..." onChange={handleChangeSearch} value={search}/>
          </Col>
        </Row>
        <Row>
          {posts.map(({ id, title, content }) => (
            <Col key={`post-${id}`} md="6" lg="3" className='my-2'>
              <Post id={id} title={title} content={content} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}

export default Home