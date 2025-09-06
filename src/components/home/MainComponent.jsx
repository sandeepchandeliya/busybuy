import styles from '../../styles/maincompo.module.css';
import FilterBar from './filterBar';
import HomeContainer from './homecontainer';
function MainContainer(props) {
  const { price, setPrice, category, setCategory, search, Filter } = props;
  return (
    <>
      {/* Main container holding filter sidebar and product display */}
      <div className={styles.mainContainer}>
        {Filter && (
          <div className={styles.left}>
            <FilterBar
              price={price}
              setPrice={setPrice}
              setCategory={setCategory}
            />
          </div>
        )}
        <div className={styles.right}>
          <HomeContainer
            category={category}
            search={search}
            price={price}
            Filter={Filter}
          />
        </div>
      </div>
    </>
  );
}

export default MainContainer;
