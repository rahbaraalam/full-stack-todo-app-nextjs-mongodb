"use client"
import { useEffect, useState } from "react";
import Todo from "../../Components/Todo";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";

export default function Home() {
  const [formData , setFormData] = useState({
    title:"",
    description:"",
  })

  const [todoData, setTodoData] = useState([])

  const fetchTodo = async ()=>{
    const response = await axios('/api')
    setTodoData(response.data.todos)
  }

    const deletedTodo = async (id)=>{
      const response = await axios.delete('/api',{
        params:{
          mongoId:id
        }
      })
      toast.success(response.data.msg)
      fetchTodo();
    }


     const completeTodo = async (id)=>{
      const response = await axios.put('/api',{},{
        params:{
          mongoId:id
        }
      })
      toast.success(response.data.msg)
      fetchTodo();
     }

  useEffect(()=>{
    fetchTodo();
  },[])

  const onChangeHandler = (e)=>{
    const name = e.target.name;
    const value = e.target.value;
    setFormData(form=>({...form,[name]:value}))
    console.log(formData)
  }

  const onSubmitHandler = async (e)=>{
    e.preventDefault()
    try {
      //api code 
      const response = await axios.post('/api', formData)

      toast.success(response.data.msg)
      setFormData({
        title:"",
        description:"",
      });
     await fetchTodo()
    } catch (error) {
      toast.error("error")
    }
  }
  return (
    <>
    <ToastContainer 
    theme="dark" />
      <form action="" onSubmit={onSubmitHandler} className="flex items-start flex-col gap-2 w-[90%] lg:w-[80%] mt-24 px-2 mx-auto ">
        <input onChange={onChangeHandler} value={formData.title} type="text" name="title" placeholder="Enter Title" className="px-3 py-2 border-2 w-full" />
        <textarea onChange={onChangeHandler} value={formData.description}  name="description" placeholder="Enter Description" className="px-3 py-2 border-2 w-full"></textarea>
        <button type="submit" className="bg-orange-600 py-3 px-11 text-white">Add Todo</button>

        
      </form>

      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default mt-24 w-[90%] lg:w-[80%]  mx-auto">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                Id
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Title
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Description
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            
            {todoData.map((item , index)=>{
              return <Todo key={index} title={item.title} description={item.description} complete={item.isCompleted} mongoId={item._id} id={index} deletedTodo={deletedTodo} completeTodo={completeTodo}/>
            })}
            
          </tbody>
        </table>
      </div>



      


    </>
  );
}
