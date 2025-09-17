import React, { useState } from 'react';

function NoteForm({ onAddNote, editingNote }) {
  const [title, setTitle] = useState(editingNote ? editingNote.title : '');
  const [content, setContent] = useState(editingNote ? editingNote.content : '');
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    setTitle(editingNote ? editingNote.title : '');
    setContent(editingNote ? editingNote.content : '');
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let formErrors = {};
    if (!title.trim()) formErrors.title = 'Title is required';
    if (!content.trim()) formErrors.content = 'Content is required';
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      onAddNote({ title, content });
      setTitle('');
      setContent('');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card shadow-lg border-0" style={{ borderRadius: '18px', background: '#fff', boxShadow: '0 8px 32px rgba(33,150,243,0.12)' }}>
            <div className="card-body p-4">
              <h3 className="card-title mb-4 text-center fw-bold" style={{ color: '#2196f3', letterSpacing: '0.5px' }}>
                {editingNote ? 'Edit Note' : 'Add a New Note'}
              </h3>
              <form onSubmit={handleSubmit} className="note-form">
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ color: '#2196f3' }}>Title</label>
                  <input
                    type="text"
                    className={`form-control form-control-lg ${errors.title ? 'is-invalid' : ''}`}
                    style={{ borderRadius: '10px', fontSize: '1.08rem' }}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter note title"
                  />
                  {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ color: '#2196f3' }}>Note Content</label>
                  <textarea
                    className={`form-control form-control-lg ${errors.content ? 'is-invalid' : ''}`}
                    style={{ borderRadius: '10px', fontSize: '1.08rem', minHeight: '90px' }}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter note content"
                  />
                  {errors.content && <div className="invalid-feedback">{errors.content}</div>}
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold" style={{ fontSize: '1.1rem', background: '#2196f3', borderRadius: '10px', boxShadow: '0 2px 8px rgba(33,150,243,0.08)' }}>
                  {editingNote ? 'Update Note' : 'Add Note'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteForm;
