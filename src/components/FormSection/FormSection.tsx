import React, { useEffect, useState } from 'react'
import InputText from '../FormFields/InputText/InputText';
import InputSelect from '../FormFields/InputSelect/InputSelect';
import InputCheckbox from '../FormFields/InputCheckbox/InputCheckbox';
import './FormSection.css';

export type Validation = {
    type: string;
    message: string;
    value?: number;
};

type Options = {
    value: string;
    label: string;
};

export type InputField = {
    id: string;
    type: string;
    label: string;
    required?: boolean;
    validation?: Validation[];
    placeholder?: string;
    options?: Options[];
    dependsOn?: {
        fieldId: string;
        condition: string;
        value: string;
    };
};

type FormSectionProps = {
    data: {
        title: string;
        fields: InputField[];
        submitButton: {
            text: string;
            loadingText: string;
        }
    }
};
const FormSection = (props: FormSectionProps) => {
    const { data } = props;
    const [errors, setErrors] = useState({});
    const [isFormValid, setIsFormValid] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formValues, setFormValues] = useState<Record<string, string>>({});
    const [showModal, setShowModal] = useState(false);

    const handleValueChange = (id: string, value: string, errorMessage: string) => {
        setFormValues((prev) => ({ ...prev, [id]: value }));
        setErrors((prev) => ({ ...prev, [id]: errorMessage }));
    };

    const getRelevantInput = (item: InputField) => {
        switch (item.type) {
            case 'text':
            case 'number':
            case 'date':
                return <InputText {...item} onValueChange={(value: string, error: string) => handleValueChange(item.id, value, error)} />;
            case 'select':
                return <InputSelect {...item} onValueChange={(value: string, error: string) => handleValueChange(item.id, value, error)} />;
            case 'checkbox':
                return <InputCheckbox {...item} onValueChange={(value: string, error: string) => handleValueChange(item.id, value, error)} />
            default:
                return <span></span>
        }
    };

    useEffect(() => {
        const hasErrors = Object.values(errors).some((err) => typeof err === 'string' && err.length > 0);

        const missingRequired = data.fields.some(
            (field) =>
                field.required &&
                (!formValues[field.id] || formValues[field.id] === "")
        );
        setIsFormValid(!hasErrors && !missingRequired);
    }, [errors, data, data.fields]);

    const onSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!isFormValid) return;
        setIsSubmitting(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            setShowModal(true);
        } catch (err) {
            console.error("Error submitting form:", err);
        } finally {
            setIsSubmitting(false);
        }
    }

    const checkDependency = (field: InputField): boolean => {
        if (!field.dependsOn) return true;

        const { fieldId, condition, value } = field.dependsOn;
        const parentValue = formValues[fieldId];

        switch (condition) {
            case "equals":
                return parentValue === value;
            case "notEquals":
                return parentValue !== value;
            default:
                return true;
        }
    };


    return (
        <div className="formSection">
            <h4>{data?.title}</h4>
            <form onSubmit={(e) => onSubmitForm(e)}>
                {data?.fields?.map((item: InputField, index: number) => {
                    if (!checkDependency(item)) return null;
                    return (
                        <div key={`${item.id}-${index}`}>
                            {getRelevantInput(item)}
                        </div>
                    );
                })}
                <input
                    className={`${!isFormValid ? 'submitDisabled submit' : 'submit'}`}
                    type="submit"
                    value={isSubmitting ? data.submitButton.loadingText : data.submitButton.text}
                    disabled={!isFormValid}
                />
            </form>
            {showModal && (
                <div className='modalContainer'>
                    <div className='overlay'></div>
                    <div className='modal'>
                        <button className='close' onClick={() => setShowModal(false)}>X</button>
                        {Object.entries(formValues).map(([key, value]) => (
                            <p key={key}>
                                <strong>{key}:</strong> {String(value)}
                            </p>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default FormSection
