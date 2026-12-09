import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

const AddComment = ({ asin, onCommentAdded }) => {
  /* STATE DEL FORM E DEI MESSAGGI */
  const [comment, setComment] = useState("");
  const [rate, setRate] = useState("1");
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  /* CHIAMATA API POST */
  const sendComment = async (e) => {
    e.preventDefault();
    setIsSent(false);
    setError("");

    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          comment: comment,
          rate: Number(rate),
          elementId: asin,
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      /* SVUOTO IL FORM E AGGIORNO LA LISTA */
      setComment("");
      setRate("1");
      setIsSent(true);
      onCommentAdded();
    } catch (err) {
      setError(`Invio non riuscito (${err.message})`);
    }
  };

  return (
    <Form onSubmit={sendComment} className="mb-3">
      <Form.Group className="mb-3" controlId="commentText">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          type="text"
          placeholder="Inserisci qui il testo"
          required
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="commentRate">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select value={rate} onChange={(e) => setRate(e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </Form.Select>
      </Form.Group>

      <Button type="submit">Invia</Button>

      {isSent && (
        <Alert variant="success" className="mt-3 mb-0">
          Recensione inviata!
        </Alert>
      )}
      {error && (
        <Alert variant="danger" className="mt-3 mb-0">
          {error}
        </Alert>
      )}
    </Form>
  );
};

export default AddComment;
