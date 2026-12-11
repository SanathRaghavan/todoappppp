import axios from "axios"




const API = "http://localhost:3000/todo"

export const getTodo = async()=>{
    const res = await axios.get(API)

    return res.data
}


export const addTodo = async(newTodo)=>{
    
    const res = await axios.post(API,newTodo)

    return res.data

}

export const deleteTodoo = async(id)=>{
    
  const res = await axios.delete(`${API}/${id}`)

  return res.data
}

export const editUpdate = async({id , title})=>{
    const res = await axios.put(`${API}/${id}`,{
    title
    })

    return res
}

