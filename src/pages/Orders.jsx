import { useEffect, useState } from 'react';
import styles from '../styles/orders.module.css';
import Loader from '../components/loader';
import MyOrder from '../components/orders/MyOrders';
import { useSelector } from 'react-redux';
import { productSelector } from '../redux/productReducer';
import { Link } from 'react-router-dom';

function Orders() {
  const [isLoading, setLoading] = useState(true);
  const { myOrders } = useSelector(productSelector)

  useEffect(() => {
    const timer = 
    setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);
console.log('Orders:', myOrders); 

  if (isLoading) return <Loader />;

  return (
    <div className={styles.mainContainer}>
      <h1 className={styles.orderHeading}>My Orders</h1>

      {myOrders.length === 0 ? (
        <div className={styles.noOrders}>
          <h2>You haven’t placed any orders yet!</h2>
          <Link to="/" className={styles.startShopping}>
            Start Shopping →
          </Link>
        </div>
      ) : (
        <div className={styles.orderListContainer}>
          {myOrders.map((order, i) => (
            <MyOrder key={i} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
