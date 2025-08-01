import React from 'react';
import './style.css';

const SubmitButton = ({ onClick, buttonName = 'Submit' }) => (
    <button type="button" className="submit-btn" onClick={onClick}>
        {buttonName}
    </button>
);

function InputText({ name, value, onChange, required }) {
    return (
        <input
            type="text"
            name={name}
            value={value}
            onChange={onChange}
            required={required}
        />
    );
}

function InputEmail({ name, value, onChange, required }) {
    return (
        <input
            type="email"
            name={name}
            value={value}
            onChange={onChange}
            required={required}
        />
    );
}

export { SubmitButton, InputText, InputEmail };