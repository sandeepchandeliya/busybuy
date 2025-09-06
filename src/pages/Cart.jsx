import { useNavigate } from 'react-router-dom';
import styles from '../styles/cart.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Loader from '../components/loader';
import CartDetails from '../components/cart/CartDetails';
import { authSelector } from '../redux/authReducer';
import {
  clearCartThunk,
  productSelector,
  purchaseAllThunk,
} from '../redux/productReducer';

function Cart() {
  const navigate = useNavigate();
  const { cart, total, itemInCart } = useSelector(productSelector);
  const { userLoggedIn } = useSelector(authSelector);
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 300);
  }, []);

  const handlePurchase = () => {
    if (itemInCart === 0) {
      toast.error('No item in cart!');
      return;
    }

    dispatch(purchaseAllThunk());
    toast.success('Your order placed successfully!');
    navigate('/myorder');
  };

  return isLoading ? (
    <Loader />
  ) : (
    <div className={styles.mainContainer}>
      {/* Cart Header */}
      <div className={styles.header}>
        <h1 className={styles.greeting}>
          Hey {userLoggedIn.name}, <span>Your cart has:</span>
        </h1>

        <div className={styles.summaryBox}>
          <div className={styles.summarySection}>
            <p>
              Items: <strong>{itemInCart}</strong>
            </p>
            <button
              className={styles.removeAll}
              onClick={()=>dispatch(clearCartThunk())}
            >
              Remove
            </button>
          </div>

          <div className={styles.summarySection}>
            <p>
              Total: <strong>₹{total}</strong>
            </p>
            <button className={styles.purchaseAll} onClick={handlePurchase}>
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className={styles.itemContainer}>
        {cart.length === 0 ? (
          <h2 className={styles.emptyCart}>Nothing in your cart!</h2>
        ) : (
          cart.map((product, index) => (
            <CartDetails key={index} product={product} />
          ))
        )}
      </div>
    </div>
  );
}

export default Cart;
