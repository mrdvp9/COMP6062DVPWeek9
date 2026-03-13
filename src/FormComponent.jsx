import { useRef, useEffect, useState } from 'react';

function FormComponent({ onSubmit }) {
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState('');

  // Focus the input whenever this component is shown
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type something..."
      />
      <button
        type="button"
        onClick={() => onSubmit(inputValue)}
      >
        Submit
      </button>
    </div>
  );
}

export default FormComponent;