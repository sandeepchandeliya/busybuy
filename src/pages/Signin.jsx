import { NavLink, useNavigate } from 'react-router-dom';

import { useRef, useState } from 'react';
import styles from '../styles/signIn.module.css';
import { useDispatch } from 'react-redux';
import { createSessionThunk } from '../redux/authReducer';
function SignIn() {
  const navigate = useNavigate();

  const passRef = useRef();
  const emailRef = useRef();
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  async function handleSubmit(e) {
    e.preventDefault();

    const data = {
      email: emailRef.current.value.trim(),
      password: passRef.current.value,
    };
   
    
    try {
    const status = await dispatch(createSessionThunk(data)).unwrap();
    if (status) {
      navigate('/');
    } else {
      setError('Invalid login'); 
    }
  } catch (err) {
    setError('Login failed: ' + err.message);
  }
  }

  return (
    <>
      <div className={styles.container}>
        <div className={styles.inputForm}>
          <h1>Sign In</h1>

          {error && <p className={styles.error}>{error}</p>}

          <form onSubmit={handleSubmit}>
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

          <div className={styles.switchAuth}>
            <NavLink to="/signup">Create New Account</NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignIn;
