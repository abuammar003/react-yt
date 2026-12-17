import React from 'react';
// import './App.css';       //CSS for this project is in 'Tailwindcss'.
import Todo from './Projects/Project 1/Todo';
import Mapmethod from './Topics/1Mapmethod';
import ConditionalRendering from './Topics/2ConditionalRendering';
// import ListingData from './Topics/3Props/ListingData';
import Props from './Topics/3Props/data';
import Container from './Topics/3Props/ChildProps/Container';
import HandlingEvents from './Topics/4HandlingEvents';

import StateManagement from './Topics/5Hooks/1-StateManagement';
import UseRefHook from './Topics/5Hooks/2-useRef';
import LearnUseContext from './Topics/5Hooks/3-useContext';   //Importing Context API


function App() {
    // let groceryList = ['Salt', 'Oil', 'Rice', 'Wheat Floor', 'Soyabean'];
 
 
  return (
    <div> 

      {/* Main Heading of the Project */}
      <h1 className='bg-red-700 text-white text-5xl text-center' > Hello World! This is my React Rivision Course. </h1>
      
      

        {/* Projects For Learning */}
          {/* Project 1=> Todo App */}
            {/* <Todo /> */}



        {/* Topics Which Learn in this Course */}
          {/* <Mapmethod /> */}
          {/* <ConditionalRendering /> */}
          {/* <ListingData /> */}
          {/* <Props /> */}
          {/* <Container /> */}
          {/* <HandlingEvents groceryItems={groceryList}/> */}



          {/* Hooks => */}

          <LearnUseContext>
            <StateManagement />
          </LearnUseContext>
      
          {/* <UseRefHook /> */}

    </div> 
  )
}

export default App;
