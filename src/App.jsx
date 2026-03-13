import { useState } from 'react';
import FormComponent from './FormComponent';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  function handleSubmit(value) {
    // Hide the form immediately
    setShowForm(false);

    // Wait 1 second, then show the message
    setTimeout(() => {
      setMessage(`You submitted: "${value}"`);
    }, 1000);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Hide' : 'Show'}
      </button>

      {showForm && (
        <FormComponent onSubmit={handleSubmit} />
      )}

      {message && <p>{message}</p>}
    </>
  );
}

export default App;