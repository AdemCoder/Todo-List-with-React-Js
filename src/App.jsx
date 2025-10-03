
import './App.css'
import Todo from './todoBox'
import { TaskContext } from './context'

import { useState } from 'react';

const TodosArray = [
  
];




function App() {
  
    const [Todos, setTodos] = useState(TodosArray);

  return (
    
      <TaskContext.Provider value={{Todos,setTodos}} >
   <div >
        <Todo/>
    </div>
</TaskContext.Provider>
 

  )
}

export default App
