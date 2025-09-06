import { useRef, useState } from "react";

import { useNavigate } from "react-router-dom";
import styles from '../styles/signIn.module.css'
import { useDispatch } from "react-redux";
import { createUserThunk } from '../redux/authReducer'
function SignUp(){
    const dispatch = useDispatch();
const nameRef = useRef();
const emailRef = useRef();
const passRef = useRef();


  const navigate = useNavigate();

  const [error,setError] = useState('');


  async  function handleSubmit(e) {
    e.preventDefault();

    const data={
        name:nameRef.current.value.trim(),
        email:emailRef.current.value.trim(),
        password:passRef.current.value.trim(),
        
    }
    
    try {
    await dispatch(createUserThunk(data)).unwrap();
    navigate('/signin');
  } catch (err) {
    setError('Signup failed: ' + err.message);
  }
   

  }


  return(
     <div className={styles.container}>
            <div className={styles.inputForm}>
                <h1>Sign Up</h1>

                
                {error && <p className={styles.error}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">FullName</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name"
                        required
                        ref={nameRef}
                    />

                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter Email"
                        required
                        ref={emailRef}
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Enter Password"
                        required
                        ref={passRef}
                    />

                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
  )
}

export default SignUp;