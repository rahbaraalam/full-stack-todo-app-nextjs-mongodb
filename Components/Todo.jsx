import React from 'react'

const Todo = ({id,title,description, mongoId , complete,deletedTodo,completeTodo}) => {
    return (
        

            <tr className="bg-neutral-primary border-b border-default">
                <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                    {id+1}
                </th>
                <td className={`px-6 py-4 ${complete?"line-through":""}`}>
                    {title}
                </td>
                <td className={`px-6 py-4 ${complete?"line-through":""}`}>
                    {description}
                </td>
                <td className="px-6 py-4">
                    {complete?"Completed":"Pending"}
                </td>
                <td className="px-6 py-4 flex gap-1">
                    <button className='py-2 px-4 bg-red-500 text-white' onClick={()=>deletedTodo(mongoId)}>Delete</button>
                    {complete?'':<button className='py-2 px-4 bg-green-500 text-white' onClick={()=>completeTodo(mongoId)}>Done</button>
                    }
                </td>
            </tr>
        
    )
}

export default Todo