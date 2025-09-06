import Card from './card';
import styles from '../../styles/homecontainer.module.css';
import {data} from '../../assets/data'
// import { useItemContext } from '../../context/itemContext';

function HomeContainer(props) {
  const { Filter, price, search, category } = props;
  // const { data } = useItemContext();

  // Filter items based on search, price, and category filters
  const filteredItems = data.filter((item) => {
    const matchesSearch =
      search === '' || item.name.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = !Filter || item.price <= price;
    const matchesCategory =
      !Filter || category === 'none' || item.category === category;
    return matchesSearch && matchesPrice && matchesCategory;
  });

  return (
    <>
      <div className={styles.container}>
        {filteredItems.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}

export default HomeContainer;
