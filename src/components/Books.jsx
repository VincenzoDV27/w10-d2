import { useState } from "react";
import { Button, ButtonGroup, Card, Col, Form, Row } from "react-bootstrap";
import books from "../data/fantasy.json";

/* FORMATO DEL PREZZO IN EURO */
const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

const Books = ({ selectedAsin, changeSelectedBook }) => {
  /* STATE DI ORDINAMENTO E FILTRI */
  const [order, setOrder] = useState("title");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  /* FILTRO DEI LIBRI PER TITOLO E PREZZO MASSIMO */
  const filteredBooks = books
    .filter((book) => book.title.toLowerCase().includes(search.toLowerCase()))
    .filter((book) => maxPrice === "" || book.price <= Number(maxPrice));

  const sortedBooks = filteredBooks.toSorted((a, b) => {
    if (order === "title") {
      return a.title.localeCompare(b.title);
    }
    if (order === "priceAsc") {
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="maxPrice">
            <Form.Label>Prezzo massimo</Form.Label>
            <Form.Select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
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
          variant={order === "title" ? "dark" : "outline-dark"}
          onClick={() => setOrder("title")}
        >
          Titolo
        </Button>
        <Button
          variant={order === "priceAsc" ? "dark" : "outline-dark"}
          onClick={() => setOrder("priceAsc")}
        >
          Prezzo ↑
        </Button>
        <Button
          variant={order === "priceDesc" ? "dark" : "outline-dark"}
          onClick={() => setOrder("priceDesc")}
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
                selectedAsin === book.asin
                  ? "h-100 book-card border-danger border-3"
                  : "h-100 book-card"
              }
              onClick={() => changeSelectedBook(book.asin)}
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
};

export default Books;
