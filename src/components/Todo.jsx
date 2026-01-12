import { useState } from "react"

const Todo = () =>{
    const [todo, setTodo] = useState("")
    console.log(todo)
    const [allTodo, setAllTodo] = useState([])

    const allTodoclick = () =>{
        setAllTodo([...allTodo, todo])
        console.log("allTodoclcked");
        
    }

    return(
        <div className="" style={{border:'1px solid black'}}>
            <div style={{border:'2px solid red'}}>
                <div className="">Add Todo</div>
                <input type="text" onChange={(e)=> setTodo(e.target.value)} />
                <button onClick={allTodoclick}>Add todo</button>
            </div>
            <div className="" style={{border:"2px solid white"}}>
                <div className="">All Todos are</div>
                {allTodo.length!=0 ? <div className="">
                    {allTodo.map((todo)=> <div className="">
                        {todo}
                    </div> )}
                </div> : "No todos"}
            </div>
        </div>
    )
    
}

export default Todo