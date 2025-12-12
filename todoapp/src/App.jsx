import { useEffect } from "react";
import { useState } from "react"
import "./stylemodule.css";
import Todoitem from "./components/todoitems";
import Todomodles from "./components/tododetails";

function App() {
  
  const [Todolist,setTodolist]=useState([]);
  const [pending,setpending]=useState(false);
  const [error,seterror]=useState('');
  const [tododetails,settododetails]=useState(null);
  const [opendialog,setopendialog]=useState(false);



  async function fetchtodolist(){
    try {
      setpending(true);
       const response = await fetch('https://dummyjson.com/todos');
       const result = await response.json();
       console.log(result);
       if(result.todos&&result.todos.length>0)
        {
          setTodolist(result.todos);
          setpending(false);
        }
        else{
          setTodolist([]);
          setpending(false);
        }
        seterror('');
        
      } catch (error) {
        console.log(error);
        seterror('Some error occurred');
      }
    }
    async function fetchdetails(getid)
    {
        console.log(getid);
        try {
          const response=await fetch(`https://dummyjson.com/todos/${getid}`);
          const result=await response.json();
          console.log(result);
          if(result)
          {
            settododetails(result);
            setopendialog(true);

          }
          else{
            setopendialog(false);
            settododetails(null);
          }
          
        } catch (error) {
          console.log(error);
          
        }
        
    }
    useEffect(()=>{
      fetchtodolist();
    },[])
  return (
    <div className="namewrapper">
    <h1 className="header">Todo app using material ui</h1>
    <div className="todowrapper">
      {
        Todolist && Todolist.length>0?
        Todolist.map(todoitem=>
          <Todoitem key={todoitem.id} fetchdelist={fetchdetails}  todo={todoitem}/>
        ):null
        
      }
      {/* {
        console.log(Todolist)
      } */}
    </div>
    <Todomodles opendialog={opendialog} tododetails={tododetails} setopendialog={setopendialog} settododetails={settododetails}/>
    </div>
  )
}

export default App
