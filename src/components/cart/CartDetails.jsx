import { useDispatch } from 'react-redux';
import styles from '../../styles/cardetails.module.css';
import {
  removeFromCartThunk,
  increaseQuantThunk,
  decreaseQuantThunk,
} from '../../redux/productReducer';
function CartDetails({ product }) {
  const { name, image, price, category, quantity } = product;

  const dispatch = useDispatch();

  return (
    <>
      <div className={styles.cartItem}>
        {/* Product Image */}
        <div className={styles.imageWrapper}>
          <img src={image} alt={category} className={styles.productImage} />
        </div>

        {/* Product Details */}
        <div className={styles.details}>
          <h2 className={styles.name}>{name}</h2>

          <div className={styles.infoRow}>
            <span className={styles.price}>₹{price}</span>

            <div className={styles.quantityControl}>
              <button
                className={styles.iconBtn}
                onClick={() => dispatch(decreaseQuantThunk(product))}
                aria-label="Decrease quantity"
              >
                <i className="fa-solid fa-circle-minus"></i>
              </button>
              <span className={styles.quantity}>{quantity}</span>
              <button
                className={styles.iconBtn}
                onClick={() => dispatch(increaseQuantThunk(product))}
                aria-label="Increase quantity"
              >
                <i className="fa-solid fa-circle-plus"></i>
              </button>
            </div>
          </div>

          <button
            className={styles.removeBtn}
            onClick={() => dispatch(removeFromCartThunk(product))}
          >
            Remove from Cart
          </button>
        </div>
      </div>
    </>
  );
}

export default CartDetails;
