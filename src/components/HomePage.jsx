import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import '../styles/HomePage.css';

function HomePage({ notes, onNewNote, onEdit, onDelete, onView }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.topics.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="home-page">
      {/* Motivation Section */}
      <div className="motivation-section">
        <div className="motivation-content">
          <h1>Master Data Structures & Algorithms</h1>
          <p>
            "Every expert was once a beginner. Your DSA journey starts here. Track your progress, 
            remember your solutions, and become unstoppable. 💪"
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-container">
        {/* Stats Section */}
        <div className="stats-section">
          <div className="stats-card">
            <h2 className="stats-number">{notes.length}</h2>
            <p className="stats-label">Total Notes Created</p>
          </div>
        </div>

        {/* Search and Notes Section */}
        <div className="search-section">
          <div className="search-container">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search by problem name or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button onClick={onNewNote} className="new-note-btn">
              <Plus size={20} />
              New Note
            </button>
          </div>

          {/* Notes Grid */}
          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <p>
                {notes.length === 0 
                  ? 'No notes yet. Create your first note!' 
                  : 'No matching notes found.'}
              </p>
            </div>
          ) : (
            <div className="notes-grid">
              {filteredNotes.map(note => (
                <div key={note.id} className="note-card">
                  <div className="note-card-content">
                    <h3 className="note-title">{note.title}</h3>
                    
                    <div className="note-info">
                      <div className="topics-container">
                        {note.topics.map((topic, idx) => (
                          <span key={idx} className="topic-badge">
                            {topic}
                          </span>
                        ))}
                      </div>
                      <div className="difficulty-container">
                        <span className={`difficulty-badge difficulty-${note.difficulty.toLowerCase()}`}>
                          {note.difficulty}
                        </span>
                      </div>
                    </div>

                    <div className="button-group">
                      <button
                        type="button"
                        onClick={() => onView(note.id)}
                        className="btn btn-view"
                      >
                        <Eye size={16} />
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(note)}
                        className="btn btn-edit"
                      >
                        <Edit size={16} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(note.id)}
                        className="btn btn-delete"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;