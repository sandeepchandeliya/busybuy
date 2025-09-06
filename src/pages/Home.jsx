
import Loader from '../components/loader';
import { useEffect, useState } from 'react';
import MainContainer from '../components/home/MainComponent';
import styles from '../styles/home.module.css';
import { useDispatch, useSelector } from 'react-redux';
import {
  authSelector,
  getInitialUserList,
  setLoggedIn,
  setUserLoggedIn,
} from '../redux/authReducer'
import { getInitialCartOrderThunk } from '../redux/productReducer';
function Home() {

  const dispatch = useDispatch();
  const {isLoggedIn, userLoggedIn } =useSelector(authSelector)
  const [price, setPrice] = useState(3000);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('none');

  const [isLoading, setIsLoading] = useState(true);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  
  useEffect(()=>{
    setTimeout(()=>setIsLoading(false),400)

    const token =window.localStorage.getItem('token');
    if(token){
      const index=window.localStorage.getItem('index')
      const user =JSON.parse(index);
      dispatch(setLoggedIn(token));
      dispatch(setUserLoggedIn(user))
    }
  },[])
  useEffect(()=>{
    if(userLoggedIn){
      dispatch(getInitialCartOrderThunk())
    }
  },[userLoggedIn])

  useEffect(()=>{
    // if(isLoggedIn){
      dispatch(getInitialUserList())
    // }
  },[])

  if (isLoading) return <Loader />;

  return (
    <>
      <div className={styles.header}>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button onClick={() => setIsFilterVisible((prev) => !prev)}>
          {isFilterVisible ? 'Cancel' : 'Filter'}
        </button>
      </div>

      <MainContainer
        category={category}
        search={searchTerm}
        price={price}
        Filter={isFilterVisible}
        setPrice={setPrice}
        setCategory={setCategory}
      />
    </>
  );
}

export default Home;
