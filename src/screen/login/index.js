import React, { useState } from 'react';
import './style.css'; // import the CSS file
import { SubmitButton, InputText, InputEmail } from '../../components/button';
let num = 0
const LoginForm = () => {
    // const [formData, setFormData] = useState({
    //     name: '',
    //     emailID: '',
    // });
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [counterVal, setCounterVal] = useState(0);

    const handleChange = (e) => {
        const { name, value } = e.target;

        console.log('name', name)
        console.log('value', value)
        if (name == "name") {
            setName(value)
        } else if (name == "email") {
            setEmail(value)
        }



        // setFormData((prevData) => ({
        //     ...prevData,
        //     [name]: value,
        // }));

        // setFormData((prevData) => {
        //     return {
        //         ...prevData, [name]: value
        //     }

        // })
    };

    const handleSubmit = (e) => {
        // e.preventDefault();
        alert(`Name: ${name}\nEmail ID: ${email}`);
    };



    return (
        <form className="user-form" >
            <h2>User Form:{counterVal}:{num}</h2>

            <div className="form-group">
                <label>Name:</label>
                {/* <input
                    type="text"
                    name="name"
                   // value={formData.name}
                     value={name}
                    onChange={handleChange}
                    required
                /> */}
                
            </div>
            <InputText
                name="name"
                value={name}
                onChange={handleChange}
                required
            />

            <div className="form-group">
                <label>Email ID:</label>
                {/* <input
                    type="email"
                    name="email"
                   // value={formData.emailID}
                   value={email}
                    onChange={handleChange}
                    required
                />  */}
            </div>

            <InputEmail
                name="email"
                value={email}
                onChange={handleChange}
                required
            />

            {/* <button type="submit" className="submit-btn" >
                Submit
            </button> */}
            <SubmitButton
                onClick={() => handleSubmit()}
                buttonName={'submit login'}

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

export default LoginForm;
