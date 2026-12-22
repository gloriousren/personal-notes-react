import React from 'react';
import { showFormattedDate } from '../utils';

function NoteActionButton({ variant, onClick }) {
    let buttonText = '';
    let className = '';
    let testId = '';
    
    if (variant === 'delete') {
        buttonText = 'Delete';
        className = 'note-item__delete-button';
        testId = 'note-item-delete-button';
    } else if (variant === 'archive') {
        buttonText = 'Arsipkan';
        className = 'note-item__archive-button';
        testId = 'note-item-archive-button';
    } else if (variant === 'unarchive') {
        buttonText = 'Aktifkan';
        className = 'note-item__archive-button';
        testId = 'note-item-archive-button';
    }
    
    return (
    <button
        className={className}
        type="button"
        onClick={onClick}
        data-testid={testId}
    >
        {buttonText}
    </button>
    );
}

export default NoteActionButton;