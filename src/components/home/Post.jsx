import React from 'react'

import Card from 'react-bootstrap/Card'
import { Link } from 'react-router'

function Post({ id, title, content }) {
    return (
        <Card>
            <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Text>
                    {content}
                </Card.Text>
                <Link to={`/posts/${id}`} className="link-primary">Read More</Link>
            </Card.Body>
        </Card>
    )
}

export default Post