import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";
import "./AddForm.css";

export default function AddForm() {
    const [task, setTask] = useState("");
    const dispatch = useDispatch();


    const submitHander = (evt) => {
        evt.preventDefault();
        console.log(task);
        dispatch(addTodo(task));
        setTask("");
    }

    return <>
        <form onSubmit={submitHander}>
            <input type="text" onChange={(e) => setTask(e.target.value)}></input>
            <button>Add Task</button>
        </form>
    </>
}
