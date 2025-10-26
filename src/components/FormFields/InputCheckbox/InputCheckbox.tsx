import React, { useState } from 'react'
import type { InputField } from '../../FormSection/FormSection';

type InputCheckboxProps = InputField & {
    onValueChange: any;
};

const InputCheckbox = (props: InputCheckboxProps) => {
    const { id, label, required, onValueChange } = props;
    const [error, setError] = useState('');

    const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        let errorTxt = '';
        if (required && (!e.target.value || e.target.value === "")) {
            errorTxt = "Please select an option";
        } else {
            errorTxt = "";
        }
        setError(errorTxt)
        onValueChange(e.target.value, '');
    };
    
    return (
        <div className='checkbox'>
            <input type="checkbox" id={id} name={id} value={id} onChange={(e) => onChangeInput(e)} />
            <label htmlFor={id}>{label}</label>
            {error && <p>{error}</p>}
        </div>
    )
}

export default InputCheckbox
