
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Notes App', () => {
  test('adds a valid note', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Note' } });
    fireEvent.change(screen.getByLabelText(/content/i), { target: { value: 'Test Content' } });
    fireEvent.click(screen.getByText(/add note/i));
    expect(screen.getByText('Test Note')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('does not add empty note', () => {
    render(<App />);
    fireEvent.click(screen.getByText(/add note/i));
    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    expect(screen.getByText(/content is required/i)).toBeInTheDocument();
  });

  test('deletes a note', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Delete Me' } });
    fireEvent.change(screen.getByLabelText(/content/i), { target: { value: 'To be deleted' } });
    fireEvent.click(screen.getByText(/add note/i));
    fireEvent.click(screen.getAllByText(/delete/i)[0]);
    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
  });

  test('edits a note', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Edit Me' } });
    fireEvent.change(screen.getByLabelText(/content/i), { target: { value: 'Original Content' } });
    fireEvent.click(screen.getByText(/add note/i));
    fireEvent.click(screen.getByText(/edit/i));
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Edited Title' } });
    fireEvent.change(screen.getByLabelText(/content/i), { target: { value: 'Edited Content' } });
    fireEvent.click(screen.getByText(/update note/i));
    expect(screen.getByText('Edited Title')).toBeInTheDocument();
    expect(screen.getByText('Edited Content')).toBeInTheDocument();
    expect(screen.queryByText('Edit Me')).not.toBeInTheDocument();
  });
});
