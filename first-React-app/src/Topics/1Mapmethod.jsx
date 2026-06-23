import React from 'react'

const Mapmethod = () => {
    let cars = ['Thar', 'Fortuner', 'Sierra', 'Scorpio'];

    let carsData = [
                { brand:'Bugatti', name: 'Bugatti Cheveron'},
                { brand: 'Mercedse', name: 'Benz GT'},
                { brand: 'WolksWagan', name:'Kubalt'},
                { brand: 'Tata', name:'Sierra'},
                { brand: 'Mahindra', name: 'Thar Rox'},
                { brand: 'RangeRover', name: 'Velar'},
            ];


  return (
    <div className='text-center'>
        <h1 className='text-center text-3xl font-bold'>Map Method</h1>
            {/* Single Array Data */}
            <ul>
                <h3 className='text-2xl font-bold'>Cars Name:</h3>
                {cars.map(item => ( 
                    <li key={item}> {item} </li>
                ))}
            </ul>


            {/* Array Object Data  (For multiple Objects in Array) */}
            <h3 className='text-2xl font-bold'>Cars Names And Thier Brands:</h3>
            {carsData.map((data, index) => (
                <ul className='flex justify-evenly gap-6'  key={index}>

                    <li> <span className='text-lg font-bold'> Cars Name: </span> {data.name} </li>
                    <li> <span className='text-lg font-bold'>Cars Brand:</span> {data.brand} </li>

                </ul>
            ))}
    </div>
  )
}

export default Mapmethod;