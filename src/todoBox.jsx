import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Task from './task';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { useContext } from 'react';
import { TaskContext } from './context';
import { useEffect } from 'react';



export default function Todo() {


  const {Todos, setTodos} = useContext(TaskContext)
  const [inputState, setinputState] = useState("");

  const todosJsx = Todos.map((t) => (
    <Task key={t.id} task={t} />
  ));




  function HandelAddClicked() {
    if (!inputState.trim()) return;
  
    const newTodo = { 
      id: uuidv4(), 
      title: inputState, 
      desc: "", 
      completed: false 
    };
  
    const updatedTodos = [...Todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setinputState("");
  }
  
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storedTodos);
  }, [setTodos]);


  
  function handelAll(){
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storedTodos);
   
  }

  function CompletedClicked() {

    const storedCompletedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    const completedTasks = storedCompletedTodos.filter((t) => t.completed === true);
   setTodos(completedTasks);
    
    
  }

  function NotCompletedClicked() {
    const storedNotCompletedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    const notcompletedTasks = storedNotCompletedTodos.filter((t) => t.completed === false);
    setTodos(notcompletedTasks);

  
  }

  return (
    <Card sx={{ minWidth: 600, minHeight: 400 }}>
      <CardContent>
        <Typography variant="h2" style={{ fontFamily: "A" }}>
          Todo List
        </Typography>

        {/* divider section */}
        <Divider variant="middle" />

        {/* togglebutton section */}
        <ToggleButtonGroup
          style={{ marginBottom: "20px" }}
          exclusive
          aria-label="text alignment"
        >
          <ToggleButton value="left" onClick={handelAll} >all</ToggleButton>
          <ToggleButton value="center"onClick={CompletedClicked} >completed</ToggleButton>
          <ToggleButton value="right" onClick={NotCompletedClicked} >not completed</ToggleButton>
        </ToggleButtonGroup>

        {/* tasks section */}
        {todosJsx}

        <Grid container spacing={2} alignItems="stretch">
          <Grid item xs={8}>
            <TextField sx={{minWidth:'500px'}}
              value={inputState}
              onChange={(e) => setinputState(e.target.value)}
              style={{ width: '100%', marginTop: "10px", height: "100%" }}
              id="outlined-basic"
              label="add task"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={4}>
            <Button sx={{minWidth:'100px'}}
              onClick={HandelAddClicked}
              style={{ width: '100%', marginTop: "10px", height: "100%" }}
              variant="contained"
            >
              add
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
  
}

