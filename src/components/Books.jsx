import { Component } from "react";
import { Button, ButtonGroup, Card, Col, Form, Row } from "react-bootstrap";
import books from "../data/fantasy.json";

/* FORMATO DEL PREZZO IN EURO */
const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

class Books extends Component {
  state = {
    order: "title",
    search: "",
    maxPrice: "",
  };
  render() {
    /* FILTRO DEI LIBRI PER TITOLO E PREZZO MASSIMO */
    const filteredBooks = books
      .filter((book) =>
        book.title.toLowerCase().includes(this.state.search.toLowerCase()),
      )
      .filter(
        (book) =>
          this.state.maxPrice === "" ||
          book.price <= Number(this.state.maxPrice),
      );
    const sortedBooks = filteredBooks.toSorted((a, b) => {
      if (this.state.order === "title") {
        return a.title.localeCompare(b.title);
      }
      if (this.state.order === "priceAsc") {
        return a.price - b.price;
      }
      return b.price - a.price;
    });
    return (
      <>
        {/* FILTRI: RICERCA PER TITOLO E PREZZO MASSIMO */}
        <Row className="g-3 mb-3">
          <Col md={8}>
            <Form.Group controlId="searchTitle">
              <Form.Label>Cerca un libro</Form.Label>
              <Form.Control
                type="text"
                placeholder="Titolo..."
                value={this.state.search}
                onChange={(e) => this.setState({ search: e.target.value })}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="maxPrice">
              <Form.Label>Prezzo massimo</Form.Label>
              <Form.Select
                value={this.state.maxPrice}
                onChange={(e) => this.setState({ maxPrice: e.target.value })}
              >
                <option value="">Tutti</option>
                <option value="10">Fino a 10 €</option>
                <option value="15">Fino a 15 €</option>
                <option value="20">Fino a 20 €</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
        {/* BOTTONI DI ORDINAMENTO */}
        <ButtonGroup className="mb-3">
          <Button
            variant={this.state.order === "title" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "title" })}
          >
            Titolo
          </Button>
          <Button
            variant={this.state.order === "priceAsc" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "priceAsc" })}
          >
            Prezzo ↑
          </Button>
          <Button
            variant={this.state.order === "priceDesc" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "priceDesc" })}
          >
            Prezzo ↓
          </Button>
        </ButtonGroup>
        {/* NUMERO DI LIBRI TROVATI */}
        <p className="text-secondary">{filteredBooks.length} libri trovati</p>
        {/* GRIGLIA DELLE CARD */}
        <Row className="g-3">
          {sortedBooks.map((book) => (
            <Col xs={12} md={6} xl={4} key={book.asin}>
              {/* AL CLICK COMUNICO AD App QUALE LIBRO È STATO SCELTO */}
              <Card
                className={
                  this.props.selectedAsin === book.asin
                    ? "h-100 book-card border-danger border-3"
                    : "h-100 book-card"
                }
                onClick={() => this.props.changeSelectedBook(book.asin)}
              >
                <Card.Img
                  variant="top"
                  src={book.img}
                  alt={book.title}
                  className="book-cover"
                />
                <Card.Body>
                  <Card.Title className="fs-6">{book.title}</Card.Title>
                  <Card.Text>{euro.format(book.price)}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </>
    );
  }
}

export default Books;
