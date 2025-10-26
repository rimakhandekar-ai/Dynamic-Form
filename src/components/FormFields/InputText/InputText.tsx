import React, { useState } from 'react'
import type { InputField } from '../../FormSection/FormSection'
import { validateInput } from '../../../utils/common';
import '../../FormSection/FormSection.css';

type InputTextProps = InputField & {
  onValueChange: any;
}

const InputText = (props: InputTextProps) => {
  const { type, placeholder, label, required, validation, onValueChange, id } = props;
  const [error, setError] = useState('');

  const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!validation) return null;
    const errorMessage = validateInput(e.target.value, validation);
    setError(errorMessage || '');
    onValueChange(e.target.value, errorMessage);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (type === 'number' && ["e", "E", "+", "-"].includes(e.key)) {
      e.preventDefault();
    }
  };
  
  return (
    <div>
      <p className='label'>
        {label}
        {required && <span className='asterik'>*</span>}
      </p>
      <input
        className='input'
        type={type}
        placeholder={placeholder}
        onChange={(e) => onChangeInput(e)}
        onKeyDown={handleKeyDown}
        id={id}
      />
      {error && <p className='error'>{error}</p>}
    </div>
  )
}

export default InputText
