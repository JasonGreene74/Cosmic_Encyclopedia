import React from 'react';
import { useNavigate } from 'react-router-dom';

// Button that allows users to navigate back to the previous page.
const NavigateBackButton = () => {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate(-1)} style={{ margin: '1em 0' }}>
      ← Back
    </button>
  );
};

export default NavigateBackButton;