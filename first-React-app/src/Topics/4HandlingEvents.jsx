import React from 'react'

const HandlingEvents = ({groceryItems}) => {
    // let groceryList = ['Salt', 'Oil', 'Rice', 'Wheat Floor', 'Soyabean'];

    // Grocery Data By Props (from App.jsx).
    // const groceryItems = props; 

        //1- Handle onChange function=>
    function handleBtn() {
        alert('Item Added Successfully!'); 
        console.log('Item Added Successfully!')
    }
                    
            // OR (Message By Items Name.)=>
    // function handleBtn({groceryItems}) {
    //     alert(`${groceryItems} Clicked Successfully!`);
    //     console.log(`${groceryItems} Added Successfully!`);
    // }


        //2- Handle onChange function=>
    function handlechange(e) {
        console.log(e.target.value);
    }


  return (
    <div className='p-4'>
        <h1 className='text-3xl text-center font-bold'>Handling Events</h1>

        <div className='p-2 border-2 rounded-2xl w-96 ml-96 mt-4'>
            <h3 className='p-1.5 text-center text-2xl bg-amber-100 mb-2'>Grocery Items List</h3>

            <input  type='text' placeholder='Search Items...'
                    className='border-2 rounded m-4 w-80 p-2' 
                        //(Handle onChange Event)- It Continiously Track the Data 
                            // onChange={(e) => e.target.value}             
                            // onChange={(e) => console.log(e.target.value)}

                                        //OR (By Function)
                            onChange={handlechange}                                        
            />
            
            {groceryItems.map((item) => (
                <ul className='flex justify-between p-1.5 bg-blue-50 m-0.5'>

                    <li key={item} className=''>{item}</li>         
                    <button className='py-1 px-2 bg-green-500 text-white cursor-pointer rounded-xl'
                            onClick={handleBtn}
                             > Add Item
                    </button>

                </ul>
            ))}
        </div>

    
    </div>
  )
}

export default HandlingEvents