import React from 'react';
import { X } from 'lucide-react';
import '../styles/ViewNotePage.css';

function ViewNotePage({ note, onBack, onEdit }) {
  return (
    <div className="view-page">
      <div className="view-container">
        <button
          type="button"
          onClick={onBack}
          className="back-button"
        >
          <X size={20} />
          Back
        </button>

        <div className="view-card">
          {/* Header */}
          <div className="view-header">
            <h1>{note.title}</h1>
          </div>

          {/* Metadata Section */}
          <div className="metadata-section">
            <div className="metadata-grid">
              <div className="metadata-item">
                <p className="metadata-label">DIFFICULTY</p>
                <span className={`difficulty-badge difficulty-${note.difficulty.toLowerCase()}`}>
                  {note.difficulty}
                </span>
              </div>
              <div className="metadata-item">
                <p className="metadata-label">TIME COMPLEXITY</p>
                <p className="metadata-value">{note.timeComplexity}</p>
              </div>
              <div className="metadata-item">
                <p className="metadata-label">SPACE COMPLEXITY</p>
                <p className="metadata-value">{note.spaceComplexity}</p>
              </div>
              <div className="metadata-item">
                <p className="metadata-label">TOPICS</p>
                <div className="topics-flex">
                  {note.topics.map((topic, idx) => (
                    <span key={idx} className="topic-badge">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="details-section">
            {note.overview && (
              <div className="detail-item">
                <h2>Overview</h2>
                <p>{note.overview}</p>
              </div>
            )}

            {note.approach && (
              <div className="detail-item">
                <h2>Approach</h2>
                <p>{note.approach}</p>
              </div>
            )}

            {note.edgeCases && (
              <div className="detail-item">
                <h2>Edge Cases</h2>
                <p>{note.edgeCases}</p>
              </div>
            )}

            {note.useCases && (
              <div className="detail-item">
                <h2>Use Cases</h2>
                <p>{note.useCases}</p>
              </div>
            )}
          </div>

          {/* Edit Button */}
          <div className="edit-footer">
            <button
              type="button"
              onClick={onEdit}
              className="btn btn-edit-large"
            >
              Edit This Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewNotePage;