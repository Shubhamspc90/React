import React, { useState } from 'react';
import './style.css'; // import the CSS file
import { SubmitButton, InputText, InputEmail } from '../../components/button';
let num = 0
const UserForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        emailID: '',
    });
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [counterVal, setCounterVal] = useState(0);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const SubmitsignUp = (e) => {

        alert(`submit signUp`);
    };

    return (
        <form className="user-form" >
            <h2>User Form:{counterVal}:{num}</h2>

            <div className="form-group">
                <label>Name:</label>
                {/* <input
                    type="text"
                    name="name"
                    value={formData.name}
                   // value={name}
                    onChange={handleChange}
                    required
                /> */}
                <InputText
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>


            <div className="form-group">
                <label>Email ID:</label>
                {/* <input
                    type="email"
                    name="emailID"
                    value={formData.emailID}
                    onChange={handleChange}
                    required
                /> */}
                <InputEmail
                    name="emailID"
                    value={formData.emailID}
                    onChange={handleChange}
                    required
                />
            </div>


            {/* <button type="submit" className="submit-btn" >
                Submit
            </button> */}
            <SubmitButton
                onClick={() => SubmitsignUp()}
                buttonName={'submit signUp'}
            />

            <button type="submit" className="increment-btn" onClick={() => {
                num++;
                setCounterVal(counterVal + 1);

            }}>
                Increment
            </button>
        </form>
    );
};

export default UserForm;
