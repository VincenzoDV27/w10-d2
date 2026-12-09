import { Component } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Header from "./components/fixedComponents/Header";
import Footer from "./components/fixedComponents/Footer";
import Welcome from "./components/Welcome";
import BookList from "./components/Books";
import CommentArea from "./components/CommentArea";

class App extends Component {
  state = {
    selectedAsin: "",
  };

  /* FUNZIONE CHE BookList USA PER COMUNICARE AD App IL LIBRO CLICCATO */
  changeSelectedBook = (asin) => {
    this.setState({ selectedAsin: asin });
  };

  render() {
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
                  selectedAsin={this.state.selectedAsin}
                  changeSelectedBook={this.changeSelectedBook}
                />
              </Col>
              {/* COLONNA DESTRA: RECENSIONI */}
              <Col lg={4}>
                <div className="sticky-top pt-3">
                  <CommentArea asin={this.state.selectedAsin} />
                </div>
              </Col>
            </Row>
          </Container>
        </main>
        <Footer />
      </>
    );
  }
}

export default App;
