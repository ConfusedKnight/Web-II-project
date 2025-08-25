import React, { useState } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

const AddComment = () => {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [legion, setLegion] = useState("");

  const navigate = useNavigate();
  const submitData = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/products", {
      method: "POST",
      "Content-Type": "application/json",
      body: JSON.stringify({
        name,
        description,
        legion,
      }),
    })
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        navigate("/");
      })
      .catch((err) => console.log(err.message));
  };

  return(
    <Container className="mt-5">
      <Row className="justify-content-md-center">
      <Col> 
      <Form 
        onSubmit={submitData} 
        className="p-4 shadow-lg rounded-4 border border-2 border-primary bg-light"
      >
        <Form.Group controlId="name" className="mb-3">
          <Form.Label className="fw-bold text-primary">Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
            className="rounded-3 shadow-sm"
          />
        </Form.Group>

        <Form.Group controlId="description" className="mb-3">
          <Form.Label className="fw-bold text-primary">Comment</Form.Label>
          <Form.Control
            as="textarea"
            placeholder="Write your comment..."
            rows={3}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-3 shadow-sm"
          />
        </Form.Group>

        <Form.Group controlId="legion" className="mb-3">
          <Form.Label className="fw-bold text-primary">Legion</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter legion name"
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-3 shadow-sm"
          />
        </Form.Group>

        <Button 
          className="my-3 w-100 fw-bold rounded-3 shadow-sm" 
          type="submit" 
          variant="primary"
        >
          Comment
        </Button>
      </Form>
    </Col>
  </Row>
</Container>
  );
}

export default AddComment;
