import { useState } from "react";

    export default function Register() {

        const [form , setForm] = useState({
            name : "",
            email : "",
            password : "",
            confirmPassword : "",
            agree : false
        });


        function handleChange(e) {
                const { name, value, type, checked } = e.target;

                setForm((prev) => ({
                ...prev,
                [name]: type === "checkbox" ? checked : value,
                }));
        }

        function validate(values) {
            const errors = {};

            if (!values.name.trim() || values.name.trim().length < 3) {
                errors.name = "Name must be at least 3 characters";
            }

            if (!values.email.includes("@")) {
                errors.email = "Enter a valid email";
            }

            if (values.password.length < 6) {
                errors.password = "Password must be at least 6 characters";
            }

            if (values.confirmPassword !== values.password) {
                errors.confirmPassword = "Passwords do not match";
            }

            if (!values.agree) {
                errors.agree = "You must agree to the terms";
            }

            return errors;
        }

        const [touched, setTouched] = useState({});
        function handleBlur(e) {
            const { name } = e.target;
            setTouched((prev) => ({ ...prev, [name]: true }));
        }
        const errors = validate(form);

        
        const [submitted, setSubmitted] = useState(false);

        function handleSubmit(e) {
            e.preventDefault();
            setSubmitted(true);

            const currentErrors = validate(form);

            if (Object.keys(currentErrors).length > 0) return;

            alert("Registered successfully ✅");

            setForm({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
                agree: false,
            });
            setTouched({});
            setSubmitted(false);
        }

        const isValid = Object.keys(errors).length === 0;
    return (
        <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 400 }}>
        <h1>Register</h1>

        <form onSubmit={handleSubmit}>
            <div>
                <label>Full Name</label><br />
                <input name="name" value={form.name} onChange={handleChange}
                onBlur={handleBlur}/>
                {touched.name && errors.name && (
                    <p style={{ color: "red", margin: 0 }}>{errors.name}</p>
                )}
            </div>

            <div style={{ marginTop: 10 }}>
                <label>Email</label><br />
                <input name="email" type="email" value={form.email} onChange={handleChange}
                onBlur={handleBlur}/>
                {touched.email && errors.email && (
                    <p style={{ color: "red", margin: 0 }}>{errors.email}</p>
                )}
            </div>

            <div style={{ marginTop: 10 }}>
                <label>Password</label><br />
                <input name="password" type="password" value={form.value} onChange={handleChange}
                onBlur={handleBlur}/>
                {touched.password && errors.password && (
                    <p style={{ color: "red", margin: 0 }}>{errors.password}</p>
                )}
            </div>

            <div style={{ marginTop: 10 }}>
                <label>Confirm Password</label><br />
                <input name="confirmPassword" type="password" value={form.confirmPassword} 
                onChange={handleChange} onBlur={handleBlur} />
                {touched.confirmPassword && errors.confirmPassword && (
                    <p style={{ color: "red", margin: 0 }}>{errors.confirmPassword}</p>
                )}
            </div>

            <div style={{ marginTop: 10 }}>
                <label>
                    <input type="checkbox" name="agree" value={form.agree} onChange={handleChange} 
                    onBlur={handleBlur}/> I agree to terms
                </label>
                {touched.agree && errors.agree && (
                    <p style={{ color: "red", margin: 0 }}>{errors.agree}</p>
                )}
            </div>

            <button type="submit" disabled={!isValid} style={{ marginTop: 12 }}>
            Create Account
            </button>
        </form>
        <hr />
        {/* <pre>{JSON.stringify(form, null, 2)}</pre> */}
        </div>
    );
    }