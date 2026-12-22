import { useContext, useState } from 'react';
import useFetch from '../Custumhooks/useFetch';
import { useNavigate } from "react-router-dom";
import loginImage from '../Assets/login.jpg';
import './Login.scss';
import { LoginContext } from '../LoginContext/LoginContext';
const googleImage = "https://img.icons8.com/color/48/000000/google-logo.png";


const initialFormData = {
    password: '',
    name: '',
    email: '',
};


function Login() {

    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState(initialFormData);
    const navigate = useNavigate();
    const { setUser } = useContext(LoginContext);

    const { login, register, loading, error } = useFetch();


    const handleChange = (e) => {
        const { name, value, checked, type } = e.target

        if (type === 'checkbox' && name === 'vehicle') {
            setFormData(
                (previousFormData) => ({
                    ...previousFormData,
                    vehicle: checked ? [...previousFormData.vehicle, value] :
                        previousFormData.vehicle.filter((item) => item !== value)
                })
            )
        }
        else {
            setFormData(
                (previousFormData) => ({
                    ...previousFormData,
                    [name]: type === 'checkbox' ? checked : value
                })
            )
        }
    }


    const toggleForm = () => {
        setIsLogin(!isLogin);
    }

    const handleLoginSubmit = async (e) => {
        e.preventDefault();


        try {
            const result = await login(formData);

             setUser({ name: formData.name || formData.email });
            navigate("/dashboard");
            console.log("Form Data:", formData);
            setFormData(initialFormData)

            console.log("Login Success:", result);

        } catch (err) {
            console.log("Login Error:", err);
        }

    }
    const handleRegistrationSubmit = async (e) => {
        e.preventDefault();

         try {
            const result = await register(formData);

           setUser({ name: formData.name || formData.email || formData.password });
            navigate("/dashboard");
            console.log("Form Data:", formData);
            setFormData(initialFormData)

            console.log("Login Success:", result);

        } catch (err) {
            console.log("Login Error:", err);
        }


        // try {
        //     const response = await fetch(
        //         "https://node-exp-tracker.onrender.com/api/auth/register",
        //         {
        //             method: "POST",

        //             headers: {
        //                 "Content-Type": "application/json"
        //             },

        //             credentials: "include",

        //             body: JSON.stringify({
        //                 name: formData.name,
        //                 email: formData.email,
        //                 password: formData.password
        //             })
        //         }
        //     );

        //     const data = await response.json();

        //     if (!response.ok) {
        //         console.log(data.message);
        //         return;
        //     }


        //     setUser({ name: data.user?.name || formData.email || formData.password });
        //     navigate("/dashboard");
        //     console.log("Form Data:", data);
        //     setFormData(initialFormData)

        // } catch (error) {
        //     console.log("Unable to connect to server");
        // }
    }

    return (
        <div className='login-page'>
            <div className='login-form-wrapper container'>
                <div className='login-left'>
                    {isLogin ? (
                        <div>
                            <div className='login-form-title'>
                                <h1>Welcome Back!</h1>
                                <h6>Login to manage your account</h6>
                            </div>

                            <form className='login-form' onSubmit={handleLoginSubmit}>
                                <label>Enter your Email</label>
                                <input
                                    type='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email" />
                                <label>Enter your password</label>
                                <input
                                    type='password'
                                    name='password'
                                    onChange={handleChange}
                                    placeholder="Enter your password" />
                                <p className='text-end'>forgot your password?</p>

                                  {error && <p className='danger'>{error}</p>}
                                <button type="submit" disabled={loading}> {loading ? "Please wait..." : "Login"}</button>

                                <div className="divider">OR</div>

                                <button className="btn btn-light btn-lg d-flex align-items-center shadow-sm border rounded-pill px-4 py-2">
                                    <img src={googleImage} alt="Google Logo" className="me-2" width="15" height="15" />
                                    <span className="">Sign in with Google</span>
                                </button>

                                <p>Don't have an account? <strong onClick={toggleForm}>Sign Up</strong></p>

                              
                            </form>
                        </div>
                    )
                        : (
                            <form className='registration-form login-form' onSubmit={handleRegistrationSubmit}>
                                <h3>Registration Form</h3>
                                <label>Enter your Name</label>
                                <input
                                    type='text'
                                    name='name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name" />
                                <label>Enter your Email</label>
                                <input type='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email" />
                                <label>Enter your password</label>
                                <input type='password'
                                    name='password' value={formData.password} onChange={handleChange}
                                    placeholder="Enter your password" />
                                {/* <label>Enter your Number</label>
                                <input
                                    type='text'
                                    name='number'
                                    value={formData.number}
                                    onChange={handleChange}
                                    placeholder="Enter your number" /> */}

                                {/* <label>Enter your Gender</label>
                                <label className='d-flex gap-2 align-center'>
                                    <input type='radio' name='gender' value="male" onChange={handleChange} checked={formData.gender === 'male'} />Male
                                    <input type='radio' name='gender' value="female" onChange={handleChange} checked={formData.gender === 'female'} />Female
                                    <input type='radio' name='gender' value="other" onChange={handleChange} />other
                                </label>

                                <label>Enter your City</label>
                                <select name="city" value={formData.city} onChange={handleChange}>
                                    <option value="">Select City</option>
                                    <option value="Pune">Pune</option>
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Nagpur">Nagpur</option>
                                    <option value="Nashik">Nashik</option>
                                </select>

                                <label>Enter your Vehicle</label>
                                <label className='d-flex gap-2 align-center'>
                                    <input type="checkbox" name='vehicle' value="Car" checked={formData.vehicle.includes('Car')} onChange={handleChange} />
                                    Car

                                    <input type="checkbox" name='vehicle' value="Bike" checked={formData.vehicle.includes('Bike')} onChange={handleChange} />
                                    Bike

                                    <input type="checkbox" name='vehicle' value="None" checked={formData.vehicle.includes('None')} onChange={handleChange} />
                                    None
                                </label>

                                <label>Add attachment</label>
                                <input type='file' placeholder="Add a file" name='file' /> */}



                                <label className='d-flex gap-2 align-center' >
                                    <input type="checkbox"
                                        name='tnc' checked={formData.tnc} onChange={handleChange} />
                                    Accept Terms & Conditions
                                </label>
                                <button>Sign Up</button>
                                <p>Alerady have an account? <strong onClick={toggleForm}>Sign In</strong></p>
                            </form>
                        )}
                </div>
                <div className='login-right'>
                    <img src={loginImage} alt='Login' />
                </div>
            </div>
        </div>
    );
}

export default Login;