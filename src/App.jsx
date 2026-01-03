import React, { useState, useEffect } from 'react';
import './App.css';
import HomePage from './components/HomePage';
import CreateNotePage from './components/CreateNotePage';
import ViewNotePage from './components/ViewNotePage';

function App() {
  const [notes, setNotes] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [editingNote, setEditingNote] = useState(null);
  const [viewingNoteId, setViewingNoteId] = useState(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('dsaNotes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem('dsaNotes', JSON.stringify(updatedNotes));
  };

  const handleNewNote = () => {
    setEditingNote(null);
    setCurrentPage('create');
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setCurrentPage('create');
  };

  const handleDelete = (id) => {
    const updatedNotes = notes.filter(n => n.id !== id);
    saveNotes(updatedNotes);
  };

  const handleView = (id) => {
    setViewingNoteId(id);
    setCurrentPage('view');
  };

  const handleSaveNote = (formData) => {
    if (editingNote) {
      const updated = notes.map(n => 
        n.id === editingNote.id ? { ...formData, id: editingNote.id } : n
      );
      saveNotes(updated);
    } else {
      const newNote = { ...formData, id: Date.now() };
      saveNotes([...notes, newNote]);
    }
    setCurrentPage('home');
    setEditingNote(null);
  };

  const viewingNote = notes.find(n => n.id === viewingNoteId);

  return (
    <div className="App">
      {currentPage === 'home' && (
        <HomePage
          notes={notes}
          onNewNote={handleNewNote}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
        />
      )}
      {currentPage === 'create' && (
        <CreateNotePage
          editingNote={editingNote}
          onSave={handleSaveNote}
          onCancel={() => setCurrentPage('home')}
        />
      )}
      {currentPage === 'view' && viewingNote && (
        <ViewNotePage
          note={viewingNote}
          onBack={() => setCurrentPage('home')}
          onEdit={() => handleEdit(viewingNote)}
        />
      )}
    </div>
  );
}

export default App;