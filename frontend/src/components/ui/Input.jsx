import React from 'react';

const Input = ({
    label,
    error,
    className = '',
    ...props
}) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <input
                className={`
          w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all
          ${error
                        ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
                        : 'border-gray-300 focus:ring-primary-200 focus:border-primary-500'
                    }
          disabled:bg-gray-100 disabled:text-gray-500
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-xs text-red-500 animate-pulse">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
