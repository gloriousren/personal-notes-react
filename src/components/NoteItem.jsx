import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';

function highlightText(text, keyword) {
  if (!keyword) {
    return text;
  }

  const parts = text.split(
    new RegExp(`(${keyword})`, 'gi')
  );

  return parts.map((part, index) =>
    part.toLowerCase() === keyword.toLowerCase() ? (
      <mark key={index}>{part}</mark>
    ) : (
      part
    )
  );
}

function NoteItem({ id, title, body, createdAt, archived, onDelete, onArchive, searchKeyword }) {
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlightText(title, searchKeyword)}
        </h3>

        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(createdAt)}
        </p>

        <p className="note-item__body" data-testid="note-item-body">
          {highlightText(body, searchKeyword)}
        </p>
      </div>

      <div className="note-item__action" data-testid="note-item-action">
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(id)}
        />

        <NoteActionButton
          variant={archived ? 'unarchive' : 'archive'}
          onClick={() => onArchive(id)}
        />
      </div>
    </div>
  );
}

export default NoteItem;
