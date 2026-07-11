import React from 'react';
import { INPUT_REGISTRY } from './inputRegistry';

/**
 * Centralized Option Renderer
 * 
 * Dynamically renders the correct input component based on the option's input_type.
 * Every product page (admin and customer) uses this single component.
 * 
 * @param {Object} option - The product option from the API
 * @param {*} value - Current value for this option
 * @param {Function} onChange - (optionId, value) => void
 * @param {string} error - Validation error message
 */
export function OptionRenderer({ option, value, onChange, error }) {
  const Component = INPUT_REGISTRY[option.input_type];

  if (!Component) {
    console.warn(`Unknown input type: "${option.input_type}" for option "${option.display_name}"`);
    return null;
  }

  return (
    <Component
      option={option}
      value={value}
      onChange={onChange}
      error={error}
    />
  );
}
