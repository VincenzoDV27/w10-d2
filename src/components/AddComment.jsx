import { Component } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

class AddComment extends Component {
  state = {
    comment: "",
    rate: "1",
    isSent: false,
    error: "",
  };

  /* CHIAMATA API POST */
  sendComment = async (e) => {
    e.preventDefault();
    this.setState({ isSent: false, error: "" });

    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          comment: this.state.comment,
          rate: Number(this.state.rate),
          elementId: this.props.asin,
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      /* SVUOTO IL FORM E AGGIORNO LA LISTA */
      this.setState({ comment: "", rate: "1", isSent: true });
      this.props.onCommentAdded();
    } catch (error) {
      this.setState({ error: `Invio non riuscito (${error.message})` });
    }
  };

  render() {
    return (
      <Form onSubmit={this.sendComment} className="mb-3">
        <Form.Group className="mb-3" controlId="commentText">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            type="text"
            placeholder="Inserisci qui il testo"
            required
            value={this.state.comment}
            onChange={(e) => this.setState({ comment: e.target.value })}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="commentRate">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select
            value={this.state.rate}
            onChange={(e) => this.setState({ rate: e.target.value })}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit">Invia</Button>

        {this.state.isSent && (
          <Alert variant="success" className="mt-3 mb-0">
            Recensione inviata!
          </Alert>
        )}
        {this.state.error && (
          <Alert variant="danger" className="mt-3 mb-0">
            {this.state.error}
          </Alert>
        )}
      </Form>
    );
  }
}

export default AddComment;
