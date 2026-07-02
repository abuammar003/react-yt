import React, {useState, createContext } from 'react';

export const LearnContext = createContext(null);

const LearnUseContext = ({ children }) => {

    // Todo States  
    const [name, setName] = useState('');
    const [date, setDate] = useState('');
    const [todoItems, setTodoItems] = useState([]);
    
    function handleTodo() {
        if(!name || !date) {
            alert("All fields are Required!");
            return
        }
    
        // setTodoItems([...todoItems, {name, date}]);
                // OR
        setTodoItems((currValue) => [ ...currValue, {name, date} ]);   //Best when multiple States are updating.
    
        setName('');
        setDate('');
    }
        // console.log(todoItems);
    
    function removeItem(index) {        
        const delItem = [...todoItems];
        delItem.splice(index, 1);
        setTodoItems(delItem);
    }



  return (
   
        <LearnContext.Provider value={{name, setName, date, setDate, todoItems, handleTodo, removeItem}} >
            { children }
        </LearnContext.Provider>

  )
}

export default LearnUseContext ;
