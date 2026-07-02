import React, { useRef, useState } from 'react'

const UseRefHook = () => {
    
    // Todo App by Using useRef => (It allows to Store Value without re-render.)    
    const [todoItems, setTodoItems] = useState([]);
    const todoNameElement = useRef();
    const todoDateElement = useRef();

    function handleTodo() {
        const name = todoNameElement.current.value;   //Tracking refs current value by (.current) 
        const date = todoDateElement.current.value;   //accessing refs current value by (.current.value) 
        
        if(!name || !date) {
            alert("All fields are Required!");
            return
        }
        setTodoItems([...todoItems, {name, date}]);
        todoNameElement.current.value = "";
        todoDateElement.current.value = "";
        
    }
    // console.log(todoItems);

    function removeItem(index) {        
        const delItem = [...todoItems];
        delItem.splice(index, 1);
        setTodoItems(delItem);
    }

   
  return (
    <div className='flex items-center justify-center flex-col'>

        <h1 className='text-3xl font-bold mt-3 underline items-center'>useRef Hook</h1>

       

        {/* Todo App */}
            <h1 className='text-4xl mt-5 mb-2'>Todo App</h1>
        <div className='w-full h-[50vh] flex justify-center flex-col p-3 border-2'>

            <div className='flex justify-between gap-4' >

                <input type='text' placeholder='Enter Your Name' ref={todoNameElement} className='w-9/12 py-1.5 px-3 text-lg border-2 border-black rounded-xl'  />

                <input type='date' placeholder='Enter Date' ref={todoDateElement} className='py-1.5 px-2 text-lg border-2 border-black rounded-xl' />

                <button className='py-1.5 px-2.5 bg-green-500 text-white border-2 border-black cursor-pointer rounded-xl'
                        onClick={handleTodo}>  Submit  </button>  
            </div>


            <div className='w-full flex justify-between items-center flex-col p-3'>
                {todoItems.map((item, index) => (
                    <div className='w-full flex justify-around items-center gap-2 p-1 border-2 border-black'
                         key={index}>    
                        <h3 className='text-lg font-bold w-2/4 bg-blue-100 text-center p-1'>{item.name}</h3>
                        <p className='text-lg font-bold w-2/4 bg-blue-100 text-center p-1'>{item.date}</p>
                        <button className='py-1.5 px-2.5 border-2 border-black bg-red-500 text-white rounded-xl font-bold cursor-pointer' onClick={() => removeItem(index)}>Delete</button>
                    </div>    
                ))}
            </div>

        </div>


        {/*  */}



    </div>
  )
}

export default UseRefHook;