import { Badge, Button, ListGroup } from "react-bootstrap";

const CommentList = ({ comments, onDelete }) => {
  return (
    <ListGroup>
      {comments.map((comment) => (
        <ListGroup.Item key={comment._id} className="d-flex align-items-center">
          <Badge bg="warning" text="dark" className="me-2">
            {comment.rate}
          </Badge>
          <span className="flex-grow-1">{comment.comment}</span>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(comment._id)}
          >
            Elimina
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default CommentList;
