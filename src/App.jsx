
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import './App.css'
import { addTodo, deleteTodoo, editUpdate, getTodo } from './api/todoApi'
import { useState } from 'react'

function App() {

  const [input , setInput] = useState("")
  const [editInput , setEditInput] = useState("")
  const [edit , setEdit] = useState([])
   const queryClint = useQueryClient()


  const {data , isLoading ,isError} = useQuery({
    queryKey : ["todo"],
    queryFn : getTodo
  })

  const addMutatiom = useMutation({
    mutationFn : addTodo,
    onSuccess : ()=>{
     queryClint.invalidateQueries({
         queryKey : ["todo"]
     })
    }
  })

  const deleteTodo = useMutation({
    mutationFn : deleteTodoo,
    onSuccess:()=>{
      queryClint.invalidateQueries({
        queryKey :["todo"]
      })
    }
  })

  const editMutation = useMutation({
    mutationFn : editUpdate,
    onSuccess : ()=>{
      queryClint.invalidateQueries({
        queryKey : ["todo"] 
      })
    }
  })


  if (isLoading) {
    return <h1>Loading .......</h1>
  }

  if (isError) {
    return <h1>Error.......</h1>
  }

  return (
    <>
   <div>
    <h1>Todo App</h1>

    <input type="text" onChange={(e)=>setInput(e.target.value)}/>

    <button onClick={()=>addMutatiom.mutate({
      title : input,
      completed: false
    })}>add</button>
   </div>

   {data.map((item)=>(<div>
   
   <h1>{item.title}</h1>
{ edit === item.id? ( <div> <input type="text" className="border border-blue-500" onChange={(e)=>setEditInput(e.target.value)}/>

              <button className="bg-green-600 text-white px-2" onClick={()=>editMutation.mutate({
                    title : editInput,
                    id : edit,
                    completed: false
              })}>
                Save
              </button>

              <button
                onClick={() => {
                  setEdit(null);
                  setEditInput("");
                }}
                className="bg-gray-500 text-white px-2"
              >
                Cancel
              </button>
</div>):
   (<button onClick={()=>{
      setEdit(item.id)
      setInput(item.title)
    }}
    
    >updata</button>)}
    <button onClick={()=>deleteTodo.mutate(item.id)}>delete</button>
   </div>))}
    </>
  )
}

export default App
