import { useSelector } from "react-redux";
import AddForm from "../components/AddForm.jsx";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";

import "./Todo.css";


export default function Todo() {
    const todos = useSelector((state) => state.todo.todos);
    const dispatch = useDispatch();

    console.log(todos);

    const clickHandler = (id) => {
        console.log("delete");
        dispatch(deleteTodo(id));
    }

    const isUdate = (id) => {
        console.log("update");
        dispatch(markAsDone(id));
    }

    return (
        <>
            <AddForm />
            <h2>Todos List</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>{todo.task} &nbsp;&nbsp;&nbsp; <button onClick={() => clickHandler(todo.id)}>delete</button>&nbsp;&nbsp;&nbsp;


                        <button
                            onClick={() => isUdate(todo.id)}
                            disabled={todo.isDone}
                        >
                            {todo.isDone ? "Completed" : "Mark as Done"}
                        </button>
                        <br></br>
                        <br></br>
                    </li>
                ))}
            </ul>
        </>
    );
}
