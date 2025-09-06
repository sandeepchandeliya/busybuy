import styles from '../../styles/filterbar.module.css';

function FilterBar({ price, setPrice, setCategory }) {
  return (
    <>
      {/* Price Filter */}
      <div className={styles.filterBar}>
        <h1>FilterBar</h1>
        <span>Price</span>
        {`->${price}`}
        <br />
        <input
          type="range"
          min="100"
          max="60000"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </div>

      {/* Category Filter */}
      <div className={styles.box}>
        <span>Category:</span>
        <div>
          <input
            type="radio"
            id="clothing"
            name="category"
            value="clothing"
            onChange={() => setCategory('clothing')}
          />
          <label htmlFor="clothing">Clothing</label>

          <input
            type="radio"
            id="shoes"
            name="category"
            value="shoes"
            onChange={() => setCategory('shoes')}
          />
          <label htmlFor="shoes">Shoes</label>

          <input
            type="radio"
            id="electronics"
            name="category"
            value="electronics"
            onChange={() => setCategory('electronics')}
          />
          <label htmlFor="electronics">Electronic</label>

          <input
            type="radio"
            id="Books"
            name="category"
            value="Books"
            onChange={() => setCategory('Books')}
          />
          <label htmlFor="Books">Books</label>

          <input
            type="radio"
            id="none"
            name="category"
            value="none"
            onChange={() => setCategory('none')}
          />
          <label htmlFor="none">Clear</label>
        </div>
      </div>
    </>
  );
}

export default FilterBar;
