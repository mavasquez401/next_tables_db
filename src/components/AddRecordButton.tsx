'use client';
import { useState, cloneElement, ReactElement } from 'react';

interface AddRecordButtonProps {
  label: string;
  children: ReactElement<{ onClose: () => void }>;
}

export default function AddRecordButton({
  label,
  children,
}: AddRecordButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  // Clone the children and pass the onClose function
  const childrenWithProps = cloneElement(children, { onClose: handleClose });

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        + Add New {label}
      </button>

      {/* Modal overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Add New {label}</h2>
              <button
                onClick={handleClose}
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            {childrenWithProps}
          </div>
        </div>
      )}
    </>
  );
}
