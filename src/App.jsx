import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Header from "./components/fixedComponents/Header";
import Footer from "./components/fixedComponents/Footer";
import Welcome from "./components/Welcome";
import BookList from "./components/Books";
import CommentArea from "./components/CommentArea";

const App = () => {
  /* STATE SOLLEVATO: ASIN DEL LIBRO SELEZIONATO */
  const [selectedAsin, setSelectedAsin] = useState("");

  /* FUNZIONE CHE BookList USA PER COMUNICARE AD App IL LIBRO CLICCATO */
  const changeSelectedBook = (asin) => {
    setSelectedAsin(asin);
  };

  return (
    <>
      <Header />
      <main>
        <Welcome />
        <Container className="my-4">
          <Row>
            {/* COLONNA SINISTRA: CATALOGO */}
            <Col lg={8}>
              <BookList
                selectedAsin={selectedAsin}
                changeSelectedBook={changeSelectedBook}
              />
            </Col>
            {/* COLONNA DESTRA: RECENSIONI */}
            <Col lg={4}>
              <div className="sticky-top pt-3">
                <CommentArea asin={selectedAsin} />
              </div>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </>
  );
};

export default App;
