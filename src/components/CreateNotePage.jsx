import React, { useState } from 'react';
import '../styles/CreateNotePage.css';

function CreateNotePage({ editingNote, onSave, onCancel }) {
  const [formData, setFormData] = useState(
    editingNote || {
      title: '',
      topics: [],
      overview: '',
      approach: '',
      edgeCases: '',
      useCases: '',
      difficulty: 'Medium',
      timeComplexity: '',
      spaceComplexity: ''
    }
  );

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert('Please enter a problem name');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="create-page">
      <div className="create-container">
        <div className="create-card">
          <h1>{editingNote ? 'Edit Note' : 'Create New DSA Note'}</h1>

          <div className="form-group">
            <label>Problem Name</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Two Sum, Binary Search..."
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Topics (comma separated)</label>
            <input
              type="text"
              value={formData.topics.join(', ')}
              onChange={(e) => setFormData({
                ...formData,
                topics: e.target.value.split(',').map(t => t.trim()).filter(t => t)
              })}
              placeholder="e.g., Array, Hash Map, Two Pointers"
              className="form-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="form-input"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
            <div className="form-group">
              <label>Time Complexity</label>
              <input
                type="text"
                value={formData.timeComplexity}
                onChange={(e) => setFormData({ ...formData, timeComplexity: e.target.value })}
                placeholder="e.g., O(n), O(n log n)"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Space Complexity</label>
              <input
                type="text"
                value={formData.spaceComplexity}
                onChange={(e) => setFormData({ ...formData, spaceComplexity: e.target.value })}
                placeholder="e.g., O(1), O(n)"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Problem Overview</label>
            <textarea
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
              placeholder="Describe the problem statement..."
              rows="4"
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label>Approach</label>
            <textarea
              value={formData.approach}
              onChange={(e) => setFormData({ ...formData, approach: e.target.value })}
              placeholder="Explain your solution approach..."
              rows="4"
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label>Edge Cases</label>
            <textarea
              value={formData.edgeCases}
              onChange={(e) => setFormData({ ...formData, edgeCases: e.target.value })}
              placeholder="List important edge cases..."
              rows="3"
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label>Use Cases</label>
            <textarea
              value={formData.useCases}
              onChange={(e) => setFormData({ ...formData, useCases: e.target.value })}
              placeholder="Real-world use cases..."
              rows="3"
              className="form-textarea"
            />
          </div>

          <div className="button-container">
            <button
              type="button"
              onClick={handleSave}
              className="btn btn-save"
            >
              Save Note
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-cancel"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateNotePage;