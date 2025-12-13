// import React from "react";
import { ListGroup, Spinner } from "react-bootstrap";

interface Props {
  results: any[];
  loading: boolean;
  onSelect: (song: any) => void;
}

export default function AutoSuggest({ results, loading, onSelect }: Props) {
  if (loading) return <Spinner animation="border" size="sm" />;

  if (!results.length) return null;

  return (
    <ListGroup className="position-absolute w-100 shadow-sm" style={{ zIndex: 1000 }}>
      {results.map((song) => (
        <ListGroup.Item
          key={song.id}
          action
          onClick={() => onSelect(song)}
        >
          <strong>{song.name}</strong> - <small className="text-muted">{song.composer}</small>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
