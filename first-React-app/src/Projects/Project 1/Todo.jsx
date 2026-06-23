import React from 'react'

const Todo = () => {

  return (

    <div>

    

        <h1 className='text-4xl text-center my-4 font-bold'>Todo App</h1>
         <form className='w-80 p-4 flex flex-col items-center border-2 gap-4 m-auto rounded-xl'>
            <input className='border-2 rounded text-xl p-1' type='text' placeholder='Enter Your Name' />
            <input className='border-2 rounded text-xl p-1' type='email' placeholder='Enter Your E-mail' />
            <input className='border-2 rounded text-xl p-1' type='number' placeholder='Enter Your Number' />
            <button className='px-6 py-1.5 border-2 rounded-xl text-xl cursor-pointer bg-green-800 text-white'>Add</button>
        </form>   


    </div>
  

)
}

export default Todo