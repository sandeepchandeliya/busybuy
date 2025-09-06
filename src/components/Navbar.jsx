import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet } from 'react-router-dom';
import styles from '../styles/navbar.module.css';
// import { useAuthValue } from '../context/authcontext';
import { authSelector, removeSessionThunk } from '../redux/authReducer'
function Navbar() {

  // Get auth state and logout handler
  // const { loggedIn, signOut } = useAuthValue();
    const dispatch = useDispatch();
    const {isLoggedIn}= useSelector(authSelector);
  return (
    <>
      <nav className={styles.navbarMain}>
        {/* Logo */}
        <div className={styles.title}>
          <NavLink to="/" className={styles.logo}>
            <i className="fa-solid fa-bag-shopping"></i> Buy Busy
          </NavLink>
        </div>

        {/* Navigation links */}
        <div className={styles.link}>
          <NavLink to="/" className={styles.navItem}>
            <i className="fa-solid fa-house-chimney"></i> Home
          </NavLink>

          {isLoggedIn && (
            <NavLink to="/myorder" className={styles.navItem}>
              <i class="fa-solid fa-box"></i> My Orders
            </NavLink>
          )}

          {isLoggedIn && (
            <NavLink to="/cart" className={styles.navItem}>
              <i class="fa-sharp fa-solid fa-cart-shopping"></i>Cart
            </NavLink>
          )}

          {!isLoggedIn ? (
            <NavLink to="/signin" className={styles.navItem}>
              <i className="fa-solid fa-right-to-bracket"></i> Sign In
            </NavLink>
          ) : (
            <button className={styles.signOutBtn} onClick={()=>dispatch(removeSessionThunk())}>
              <i className="fa-solid fa-right-from-bracket"></i> Sign Out
            </button>
          )}
        </div>
      </nav>

      <Outlet />
    </>
  );
}

export default Navbar;
