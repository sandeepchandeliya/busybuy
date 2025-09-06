import { useDispatch } from "react-redux";
import { addToCartThunk } from '../../redux/productReducer'
import styles from '../../styles/card.module.css';
function Card(props) {
  const { image, name, category, price } = props.item;
  const dispatch = useDispatch();
  
  return (
    <>
      <div className={styles.cardMain}>
        {/* Product images */}
        <div className={styles.imgContainer}>
          <img src={image} alt={category} />
        </div>

        {/* Product Name and Price */}
        <div className={styles.productInfo}>
          <div className={styles.namePriceCnt}>
            <div className={styles.name}>{name}</div>
            <div className={styles.price}>${price}</div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className={styles.btnCnt}>
          <button onClick={() => dispatch(addToCartThunk(props.item))}>Add to cart</button>
        </div>
      </div>
    </>
  );
}

export default Card;
