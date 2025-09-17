
import React, { useState } from 'react';
import NoteForm from './NoteForm';
import NotesList from './NotesList';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Navbar({ notesCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
      <div className="container d-flex justify-content-between align-items-center">
        <span className="navbar-brand fw-bold fs-3">Notes App</span>
        <span className="badge bg-warning text-dark fs-6 px-3 py-2 shadow-sm">
          {notesCount} Note{notesCount === 1 ? '' : 's'}
        </span>
      </div>
    </nav>
  );
}

function App() {
  const [state, setState] = useState({
    notes: [],
    editingIdx: null,
    editingNote: null,
    showDeleteModal: false,
    deleteIdx: null,
    showEditModal: false,
  });

  // Add/Edit Note
  const handleAddNote = (note) => {
    if (state.editingIdx !== null) {
      const updatedNotes = state.notes.map((n, i) =>
        i === state.editingIdx ? note : n
      );
      setState({ ...state, notes: updatedNotes, editingIdx: null, editingNote: null, showEditModal: false });
    } else {
      setState({ ...state, notes: [note, ...state.notes] });
    }
  };

  // Show Edit Modal
  const handleEditNote = (idx) => {
    setState({
      ...state,
      editingIdx: idx,
      editingNote: state.notes[idx],
      showEditModal: true
    });
  };

  // Show Delete Modal
  const handleDeleteNote = (idx) => {
    setState({ ...state, showDeleteModal: true, deleteIdx: idx });
  };

  // Confirm Delete
  const confirmDeleteNote = () => {
    const updatedNotes = state.notes.filter((_, i) => i !== state.deleteIdx);
    let editingIdx = state.editingIdx;
    let editingNote = state.editingNote;
    if (state.editingIdx === state.deleteIdx) {
      editingIdx = null;
      editingNote = null;
    }
    setState({
      ...state,
      notes: updatedNotes,
      editingIdx,
      editingNote,
      showDeleteModal: false,
      deleteIdx: null
    });
  };

  // Cancel Delete
  const cancelDeleteNote = () => {
    setState({ ...state, showDeleteModal: false, deleteIdx: null });
  };

  // Cancel Edit
  const cancelEditNote = () => {
    setState({ ...state, editingIdx: null, editingNote: null, showEditModal: false });
  };

  return (
    <div className="App min-vh-100" style={{ background: 'linear-gradient(135deg, #e3f2fd 60%, #fff 100%)', minHeight: '100vh' }}>
      <Navbar notesCount={state.notes.length} />
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8 mt-1 mb-4 px-2 px-md-4">
            {/* Edit Modal */}
            <div className={`modal fade ${state.showEditModal ? 'show d-block' : ''}`} tabIndex="-1" style={{ background: 'rgba(0,0,0,0.3)' }}>
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Edit Note</h5>
                    <button type="button" className="btn-close" onClick={cancelEditNote}></button>
                  </div>
                  <div className="modal-body">
                    <NoteForm
                      onAddNote={handleAddNote}
                      editingNote={state.editingNote}
                    />
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={cancelEditNote}>Cancel</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Delete Modal */}
            <div className={`modal fade ${state.showDeleteModal ? 'show d-block' : ''}`} tabIndex="-1" style={{ background: 'rgba(0,0,0,0.3)' }}>
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Delete Note</h5>
                    <button type="button" className="btn-close" onClick={cancelDeleteNote}></button>
                  </div>
                  <div className="modal-body">
                    <p>Are you sure you want to delete this note?</p>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={cancelDeleteNote}>Cancel</button>
                    <button type="button" className="btn btn-warning" onClick={confirmDeleteNote}>Delete</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Note Form (only if not editing) */}
            {state.editingIdx === null && !state.showEditModal && (
              <NoteForm
                onAddNote={handleAddNote}
              />
            )}
          </div>
        </div>
        <NotesList
          notes={state.notes}
          onDeleteNote={handleDeleteNote}
          onEditNote={handleEditNote}
          editingIdx={state.editingIdx}
        />
      </div>
    </div>
  );
}

export default App;
