import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";
import AddComment from "./AddComment";
import CommentList from "./CommentList";

const CommentArea = ({ asin }) => {
  /* STATE DELLE RECENSIONI */
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /* CHIAMATA API GET */
  const fetchComments = async () => {
    /* SE NON C'È UN LIBRO SELEZIONATO NON FACCIO LA CHIAMATA */
    if (!asin) {
      setComments([]);
      setError("");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(COMMENTS_URL + asin, {
        headers: authHeaders(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setComments(data);
    } catch (err) {
      setError(`Caricamento non riuscito (${err.message})`);
    } finally {
      setIsLoading(false);
    }
  };

  /* CHIAMATA API DELETE */
  const deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      /* TOLGO DALLO STATE LA RECENSIONE ELIMINATA */
      setComments((prevComments) =>
        prevComments.filter((comment) => comment._id !== id),
      );
      setError("");
    } catch (err) {
      setError(`Eliminazione non riuscita (${err.message})`);
    }
  };

  /* PARTE AL PRIMO RENDER E OGNI VOLTA CHE CAMBIA L'ASIN */
  useEffect(() => {
    fetchComments();
  }, [asin]);

  return (
    <>
      <h5 className="fw-bold">Recensioni</h5>

      {!asin && (
        <p className="text-secondary">
          Seleziona un libro per vedere le recensioni
        </p>
      )}

      {asin && (
        <>
          {/* FORM PER SCRIVERE UNA RECENSIONE */}
          <AddComment asin={asin} onCommentAdded={fetchComments} />

          {error && <p className="text-danger">{error}</p>}
          {isLoading && <Spinner animation="border" />}
          {!isLoading && !error && comments.length === 0 && (
            <p>Nessuna recensione</p>
          )}
          <CommentList comments={comments} onDelete={deleteComment} />
        </>
      )}
    </>
  );
};

export default CommentArea;
