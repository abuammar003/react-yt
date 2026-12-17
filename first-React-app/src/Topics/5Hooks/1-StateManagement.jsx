import React, { useContext, useState } from 'react'
import { LearnContext } from './3-useContext';
import { MdOutlineDeleteForever } from "react-icons/md";


const StateManagement = () => {

    // Importing Values/States & Functions From useContext.
    const {name, setName, setDate, date, todoItems, handleTodo, removeItem} = useContext(LearnContext);


    //Counter
    const [count, setCount] = useState(0);

    function increament() {
       setCount(() => count + 1 );
    }

    function decreament() {
        if(count > 0){
           setCount(() => count - 1);
        } else {
            setCount(0);
        }
    }
    // console.log(count);


    // // Todo States  
    // const [name, setName] = useState('');
    // const [date, setDate] = useState('');
    // const [todoItems, setTodoItems] = useState([]);

    // function handleTodo() {
    //     if(!name || !date) {
    //         alert("All fields are Required!");
    //         return
    //     }

    //     // setTodoItems([...todoItems, {name, date}]);
    //             // OR
    //     setTodoItems((currValue) => [ ...currValue, {name, date} ]);   //Best when multiple States are updating.

    //     setName('');
    //     setDate('');
    // }
    // // console.log(todoItems);

    // function removeItem(index) {        
    //     const delItem = [...todoItems];
    //     delItem.splice(index, 1);
    //     setTodoItems(delItem);
    // }

   
  return (
    <div className='flex items-center justify-center flex-col'>

        <h1 className='text-2xl items-center'>StateManagement</h1>

        <div className='flex justify-center items-center gap-4 p-5'>
            <button onClick={decreament} className='px-2 border-2 border-black text-3xl cursor-pointer'> - </button>
            <h1 className='p-2 text-3xl border-red-500'>{count}</h1>
            <button onClick={increament} className='px-2 border-2 border-black text-3xl cursor-pointer'> + </button>
        </div>


        {/* Todo App */}
            <h1 className='text-4xl mt-5 mb-2'>Todo App</h1>
        <div className='w-full h-[50vh] flex justify-center flex-col p-3 border-2'>

            <div className='flex justify-between gap-4' >
                <input type='text' placeholder='Enter Your Name' className='w-9/12 py-1.5 px-3 text-lg border-2 border-black rounded-xl' value={name} onChange={(e) => {setName(e.target.value)}} />

                <input type='date' placeholder='Enter Date' className='py-1.5 px-2 text-lg border-2 border-black rounded-xl' value={date} onChange={(e) => {setDate(e.target.value)} }/>
                <button className='py-1.5 px-2.5 bg-green-500 text-white border-2 border-black cursor-pointer rounded-xl'
                        onClick={handleTodo}>  Submit  </button>  
            </div>


            {todoItems.length === 0 &&  
                <h1 className='text-2xl mt-10 mb-2 text-center'> No item is added to Todo. </h1>
            }

            <div className='w-full flex justify-between items-center flex-col p-3'>
                {todoItems.map((item, index) => (
                    <div className='w-full flex justify-around items-center gap-2 p-1 border-2 border-black' key={index}>    
                        <h3 className='text-lg font-bold w-2/4 bg-blue-100 text-center p-1'>{item.name}</h3>
                        <p className='text-lg font-bold w-2/4 bg-blue-100 text-center p-1'>{item.date}</p>
                        <button className='py-1.5 px-2.5 border-2 border-black bg-red-500 text-white rounded-xl font-bold cursor-pointer' onClick={() => removeItem(index)}>
                            <MdOutlineDeleteForever />
                        </button>
                    </div>    
                ))}
            </div>
           
               

        </div>

    </div>
  )
}

export default StateManagement