
function NotesList({ notes, onDeleteNote, onEditNote, editingIdx }) {
  return (
  <div className="container mt-2">
      {notes.length === 0 ? (
        <div className="text-center py-5">
          <div className="bg-white rounded-3 shadow-sm px-4 py-4 d-inline-block" style={{ color: '#2196f3', fontWeight: 600, fontSize: '1.25rem' }}>
            <span style={{ fontSize: '2rem', marginRight: '0.5rem', verticalAlign: 'middle' }}>📝</span>
            No Notes Yet
          </div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle notes-table" style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(33,150,243,0.13)', minWidth: '340px' }}>
            <thead>
              <tr style={{ background: '#2196f3', color: '#fff' }}>
                <th style={{ border: 'none', fontWeight: 700, fontSize: '1.08rem', letterSpacing: '0.5px', textAlign: 'center', background: '#2196f3', color: '#fff' }}>Title</th>
                <th style={{ border: 'none', fontWeight: 700, fontSize: '1.08rem', letterSpacing: '0.5px', textAlign: 'center', background: '#2196f3', color: '#fff' }}>Note Content</th>
                <th style={{ border: 'none', textAlign: 'center', background: '#2196f3', color: '#fff' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((note, idx) => {
                const rowBg = '#2196f3';
                return (
          <tr key={idx} className={editingIdx === idx ? 'editing' : ''} style={{ background: '#fff' }}>
            <td style={{ color: '#2196f3', fontWeight: 600, wordBreak: 'break-word', maxWidth: '180px', textAlign: 'center', background: '#fff' }}>{note.title}</td>
            <td style={{ color: '#2196f3', wordBreak: 'break-word', maxWidth: '260px', textAlign: 'center', background: '#fff' }}>{note.content}</td>
            <td style={{ textAlign: 'center', background: '#fff' }}>
                      <button
                        className="btn btn-primary btn-sm me-2 px-3"
                        style={{ background: '#2196f3', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 500 }}
                        onClick={() => onEditNote(idx)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-warning btn-sm px-3"
                        style={{ background: '#ff9800', border: 'none', color: '#fff', borderRadius: '8px', fontWeight: 500 }}
                        onClick={() => onDeleteNote(idx)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default NotesList;
