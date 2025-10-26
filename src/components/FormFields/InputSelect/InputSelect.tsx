import React, { useState } from 'react'
import type { InputField } from '../../FormSection/FormSection';

type InputSelectProps = InputField & {
    onValueChange: any;
}

const InputSelect = (props: InputSelectProps) => {
    const { options, label, required, onValueChange, id } = props;
    const [error, setError] = useState('');

    const onChangeInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        let errorTxt = '';
        if (required && (!e.target.value || e.target.value === "")) {
            errorTxt = "Please select an option";
        } else {
            errorTxt = "";
        }
        setError(errorTxt)
        onValueChange(e.target.value, errorTxt);
    };
    
    return (
        <div>
            <p className='label'>
                {label}
                {required && <span className='asterik'>*</span>}
            </p>
            <select onChange={(e) => onChangeInput(e)} className='select' id={id}>
                <option value="">
                    ----Select----
                </option>
                {options?.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}

            </select>
            {error && <p className='error'>{error}</p>}
        </div>
    )
}

export default InputSelect
