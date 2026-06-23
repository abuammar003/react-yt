import React from 'react';
import ListingData from './ListingData';

const Props = () => {
  const dataForProps = ['Shirt', 'T-shirt', 'Jeans', 'Kurta', 'Sherwani'];

  //Function Via Props=>
  function handleBtn() {
        alert('Item Added Successfully!'); 
        console.log('Item Added Successfully!')
    }

  return (
    <div className='text-center'>


          {/* Here We Passe a Props */}
        <ListingData dataItems={dataForProps} buyButton={handleBtn()} />
    
    </div>
  )
}

export default Props;