import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import { TaskContext } from './context';
import { useContext, useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';





export default function Task({ task}) {

  const { Todos, setTodos } = useContext(TaskContext);
  const [editDialog, seteditDialog] = useState(false);

  const [editTask, setEditTask] = useState({
    title: task.title,
    details: task.details,
  });

 

  // toggle dialog
  function handleDialog() {
    seteditDialog(!editDialog);
  }

  // save edited task
  function handleEdit() {
    const updatedTodos = Todos.map((t) =>
      t.id === task.id ? { ...t, title: editTask.title, details: editTask.details } : t
    );
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    seteditDialog(false); // close dialog
  }

  // toggle completed
  function completed() {
    const updatedTodos = Todos.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setTodos(updatedTodos);
   localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }  

  // delete task
  function handleDelete() {
    const updatedTodos = Todos.filter((t) => t.id !== task.id);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  return (
    <>
      <Card
        className="task"
        sx={{ minWidth: 275, background: "#3f51b5", color: "#FFFFFF" }}
      >
        <CardContent>
          <Grid container spacing={1}>
            <Grid item xs={8}>
              <Typography
                gutterBottom
                style={{ textAlign: "start", fontFamily: "A", fontSize: "30px" }}
              >
                {task.title}
              </Typography>
              <Typography
                style={{ textAlign: "start" }}
                gutterBottom
                sx={{ fontSize: 14, marginTop: 2 }}
              >
                {task.details}
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Stack direction="row" spacing={1}>
                <IconButton
                  aria-label="check"
                  onClick={completed}
                  sx={{
                    color: task.completed ? "white" :"success.main" ,
                    backgroundColor: task.completed ?"success.main" :"white" ,
                    border: "1px solid",
                    borderColor: "success.main",
                    "&:hover": { backgroundColor: "success.light", color: "white" },
                  }}
                >
                  <CheckIcon />
                </IconButton>

                <IconButton
                  aria-label="delete"
                  onClick={handleDelete}
                  sx={{
                    color: "error.main",
                    backgroundColor: "white",
                    border: "1px solid",
                    borderColor: "error.main",
                    "&:hover": { backgroundColor: "error.light", color: "white" },
                  }}
                >
                  <DeleteIcon />
                </IconButton>

                <IconButton
                  aria-label="edit"
                  onClick={handleDialog}
                  sx={{
                    color: "info.main",
                    backgroundColor: "white",
                    border: "1px solid",
                    borderColor: "info.main",
                    "&:hover": { backgroundColor: "info.light", color: "white" },
                  }}
                >
                  <EditIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Edit dialog */}
      <Dialog open={editDialog} onClose={handleDialog}>
  <DialogTitle>Edit Task</DialogTitle>
  <DialogContent>
    <TextField
      value={editTask.title}
      onChange={(e) => setEditTask({ ...editTask, title: e.target.value })}
      required
      margin="dense"
      label="Title"
      type="text"
      fullWidth
      variant="standard"
    />
    <TextField
      value={editTask.details}
      onChange={(e) => setEditTask({ ...editTask, details: e.target.value })}
      required
      margin="dense"
      label="Description"
      type="text"
      fullWidth
      variant="standard"
    />
  </DialogContent>
  <DialogActions>
    <Button onClick={handleDialog}>Cancel</Button>
    <Button onClick={handleEdit}>Save</Button>
  </DialogActions>
</Dialog>
    </>
  );
}
