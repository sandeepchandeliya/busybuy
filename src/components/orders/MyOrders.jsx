import styles from '../../styles/myorders.module.css';

// Component to display a single order
function MyOrder({ order }) {
  const { date, list, amount } = order;
  return (
    <div className={styles.orderContainer}>
      <h2 className={styles.orderDate}>Ordered On: {date}</h2>

      <table className={styles.orderTable}>
        <thead>
          <tr>
            <th>#</th>
            <th>Product</th>
            <th>Price (₹)</th>
            <th>Qty</th>
            <th>Total (₹)</th>
          </tr>
        </thead>
        <tbody>
          {list.map((product, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.quantity}</td>
              <td>{product.price * product.quantity}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="4" className={styles.totalLabel}>
              Grand Total
            </td>
            <td className={styles.totalAmount}>₹{amount}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default MyOrder;
