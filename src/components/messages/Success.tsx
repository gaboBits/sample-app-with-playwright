
import React from 'react';

interface SuccessProps {
  reset: () => void;
}

const Success: React.FC<SuccessProps> = ({ reset }) => {
  return (
    <div data-testid="success-message" className="flex flex-col items-center justify-center p-8 text-center bg-green-50 rounded-lg border border-green-200">
      <h2 className="text-2xl font-bold text-green-700 mb-2">Success!</h2>
      <p className="text-gray-600 mb-6">
        Thank you for your submission. We have received your information.
      </p>
      <button
        data-testid="submit-another-response-button"
        onClick={reset}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
      >
        Submit Another Response
      </button>
    </div>
  );
};

export default Success;
