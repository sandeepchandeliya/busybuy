import Spinner from 'react-spinner-material';

 function Loader() {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div>
          <Spinner radius={120} color={'#333'} stroke={2} visible={true} />
          <h3>Loading...</h3>
        </div>
      </div>
    </>
  );
}

export default Loader;
