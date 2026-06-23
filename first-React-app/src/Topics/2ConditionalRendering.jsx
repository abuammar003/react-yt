import React from 'react'

const ConditionalRendering = () => {
    // let groceryList = [];
    let groceryList = ['Salt', 'Oil', 'Rice', 'Wheat Floor', 'Soyabean'];

    //     //{ Condition By if-else }
    // if(groceryList.length === 0) {
    //     return <h5>No Data/List Found</h5>
    // }

  return (
    <div className='text-center'>
        <h1 className='text-3xl font-bold'>Conditional Rendering</h1>

        {/* 1st By=> if-else */}
            {/* <h3 className='text-lg font-bold'>Grocery List</h3>
            <ul >
                {groceryList.map ((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul> */}



        {/* 2nd By=> Turnary Operator */}      {/* { Condition By Turnary Operator } */}

            {/* <h3 className='text-lg font-bold'>Grocery List</h3> */}

                {/* {groceryList.length === 0 ? <h5> No Data/List Found </h5> : null }

            <ul >
                {groceryList.map ((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul> */}




        {/* 3rd By=> Logical Operators */}         {/* { Condition By Logical Operator } */}
            <h3 className='text-lg font-bold'>Grocery List</h3>

                {groceryList.length === 0 && <h5> No Data/List Found </h5> }

            <ul >
                {groceryList.map ((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>            
            

    
    </div>
  )
}

export default ConditionalRendering;