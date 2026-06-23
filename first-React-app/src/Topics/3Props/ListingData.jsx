import React from 'react'

    // Here We are importing/Using the Data of another Component as a Props =>
const ListingData = ({dataItems, buyButton}) => {
  // const {dataItems, handleBtn} = props;
  console.log(dataItems)  

  return ( 
    <div className='p-4'>
        <h1 className='text-3xl text-center font-bold'> Props </h1>

        <div className='p-2 border-2 rounded-2xl w-96 ml-96 mt-4'>
            <h3 className='p-1.5 text-center text-2xl bg-amber-100 mb-2'>Grocery Items List</h3>
            
            {dataItems?.map((item) => (
                <ul className='flex justify-between p-1.5 bg-blue-50 m-0.5'>

                    <li key={item} className=''>{item}</li>         
                    <button className='py-1 px-2 bg-green-500 text-white cursor-pointer rounded-xl'
                            onClick={buyButton}
                             > Add Item
                    </button>

                </ul>
            ))}
        </div>

    
    </div>
  )
}

export default ListingData;

        