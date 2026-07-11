/**
 * Central Input Type Registry
 * 
 * Maps input_type strings to React components.
 * 
 * TO ADD A NEW INPUT TYPE:
 * 1. Create a new component in this folder (e.g., VideoUploadInput.jsx)
 * 2. Import it below
 * 3. Add one line to INPUT_REGISTRY
 * 
 * Nothing else changes anywhere in the application.
 */

import { DropdownInput } from './DropdownInput';
import { RadioInput } from './RadioInput';
import { CheckboxInput } from './CheckboxInput';
import { TextInput } from './TextInput';
import { TextareaInput } from './TextareaInput';
import { ImageUploadInput } from './ImageUploadInput';
import { DateInput } from './DateInput';
import { NumberInput } from './NumberInput';

export const INPUT_REGISTRY = {
  dropdown: DropdownInput,
  radio: RadioInput,
  checkbox: CheckboxInput,
  text: TextInput,
  textarea: TextareaInput,
  image_upload: ImageUploadInput,
  date: DateInput,
  number: NumberInput,
};

/**
 * Types that have predefined option values (choices).
 * Used by the admin to show/hide the value editor.
 */
export const CHOICE_BASED_TYPES = ['dropdown', 'radio', 'checkbox'];

/**
 * All supported input types for the admin dropdown.
 */
export const INPUT_TYPE_OPTIONS = [
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'radio', label: 'Radio Buttons' },
  { value: 'checkbox', label: 'Checkbox (Multi-select)' },
  { value: 'text', label: 'Text Input' },
  { value: 'textarea', label: 'Text Area' },
  { value: 'image_upload', label: 'Image Upload' },
  { value: 'date', label: 'Date Picker' },
  { value: 'number', label: 'Number Input' },
];
