import React, { useState } from 'react'

const StateManagement = () => {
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
    console.log(count);

    const [name, setName] = useState('');
    const [date, setDate] = useState('');
    const [todoItems, setTodoItems] = useState([]);

    function handleTodo() {
        setTodoItems([...todoItems, {name, date}]);
        setName('');
        setDate('');
    }
    console.log(todoItems);

   
  return (
    <div className='flex items-center justify-center flex-col'>

        <h1 className='text-2xl items-center'>StateManagement</h1>

        <div className='flex justify-center items-center gap-4 p-5'>
            <button onClick={decreament} className='px-2 border-2 border-black text-3xl cursor-pointer'> - </button>
            <h1 className='p-2 text-3xl border-red-500'>{count}</h1>
            <button onClick={increament} className='px-2 border-2 border-black text-3xl cursor-pointer'> + </button>
        </div>

        <div className='w-full flex justify-center items-center flex-col p-3 border-2'>
            <form className='flex justify-between gap-4'>
                <input type='text' placeholder='Enter Your Name' className='min-w-9/12 py-1.5 px-3 text-lg border-2 border-black'
                       value={name} onChange={(e) => {setName(e.target.value)}} />
                <input type='date' placeholder='Enter Date' className='py-1.5 px-2 text-lg border-2 border-black'
                       value={date} />
                <button className='py-1.5 px-2.5 bg-green-500 text-white border-2 border-black cursor-pointer'
                        onClick={handleTodo}
                >Submit</button>  
            </form>

            <div className='flex justify-center items-center flex-col'>
                {todoItems.map((index, item) => (
                    <div className='flex justify-around gap-2 p-1' key={index}>    
                        <h3>{item.name}</h3>
                        <p>{item.date}</p>
                    </div>    
                ))}
            </div>

        </div>

    </div>
  )
}

export default StateManagement