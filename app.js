const todoInput = document.querySelector(".todo-input");
const todoEditInput = document.querySelector(".todo-edit-input");
const todoForm = document.querySelector(".todo-form");
const editTodoForm = document.querySelector(".edit-todo-form");
const todoList = document.querySelector(".todolist");
const selectFilter = document.querySelector(".filter-todos");

todoForm.addEventListener("submit", addToDoFun);

editTodoForm.addEventListener("submit", editToDoFun);

selectFilter.addEventListener("change", (e) => {
    filterValue = e.target.value;
    filterTodosFunc();
});

document.addEventListener("DOMContentLoaded", (e) => {
    // ریست کردن فیلتر به حالت All
    selectFilter.value = "all";
    filterValue = "all";

    const toDosArr = getAllToDos();
    createTodosHtml(toDosArr);
});


// let toDosArr = [];
let filterValue = "all";

function addToDoFun(e) {
    e.preventDefault();
    if (todoInput.value.trim() == "") return;

    const newToDo = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        title: todoInput.value.trim(),
        isCompleted: false,
    }

    saveTodo(newToDo);
    // toDosArr.push(newToDo);

    filterTodosFunc();

    todoInput.value = "";
}

function editToDoFun(e) {
    e.preventDefault();
    if (todoEditInput.value.trim() == "") return;
    // find(e.target.dataset.todoId);
    const toDosArr = getAllToDos();
    const findTodo = toDosArr.find((todo) => {
        return todo.id; 
    })
    findTodo.title = todoEditInput.value.trim();
    saveAllTodos(toDosArr);
    filterTodosFunc();

    todoEditInput.value = "";
    toggleModal(false);
}

function createTodosHtml(arr) {
    todoList.innerHTML = "";
    arr.forEach(todo => {
        todoList.innerHTML +=
            `
            <li class="todo">
              <p class="todo__title">${todo.title}</p>
              <span class="todo__createdAt">${new Date(todo.createdAt).toLocaleDateString("fa-IR")}</span>
              <button data-todo-id="${todo.id}" class="todo__edit show-modal"><i class="far fa-edit"></i></button>
              <button data-todo-id="${todo.id}" class="todo__check"><i class="far fa${todo.isCompleted == true ? "-check" : ""}-square"></i></button>
              <button data-todo-id="${todo.id}" class="todo__remove"><i class="far fa-trash-alt"></i></button>
            </li>
        `
    });

    // این متغیر داخل createTodosHtml تعریف شده چون خارج از این تابع قابل دسترس نیست چون هنوز در Dom وجود ندارد
    const todoRemove = document.querySelectorAll(".todo__remove");
    todoRemove.forEach(element => {
        element.addEventListener("click", removeTodoFun);
    });

    // این متغیر داخل createTodosHtml تعریف شده چون خارج از این تابع قابل دسترس نیست چون هنوز در Dom وجود ندارد
    const checkTodo = document.querySelectorAll(".todo__check");
    checkTodo.forEach(element => {
        element.addEventListener("click", checkTodoFun)
    });

    // این متغیر داخل createTodosHtml تعریف شده چون خارج از این تابع قابل دسترس نیست چون هنوز در Dom وجود ندارد
    const showModalBtn = document.querySelectorAll(".show-modal");
    showModalBtn.forEach(element => {
        element.addEventListener("click", () => toggleModal(true));
    });

}

function checkTodoFun(e) {
    find(e.target.dataset.todoId);
    const toDosArr = getAllToDos();
    const findTodo = toDosArr.find((todo) => {
        return todo.id === Number(e.target.dataset.todoId)
    })
    findTodo.isCompleted = !findTodo.isCompleted;
    saveAllTodos(toDosArr);
    filterTodosFunc();
}

function editTodoFun(e) {
    find(e.target.dataset.todoId);
    const toDosArr = getAllToDos();
    const findTodo = toDosArr.find((todo) => {
        return todo.id === Number(e.target.dataset.todoId)
    })
    findTodo.title = "";
    saveAllTodos(toDosArr);
    filterTodosFunc();
}

function removeTodoFun(e) {
    const toDosArr = getAllToDos();
    const filteredTodo = toDosArr.filter((todo) => todo.id !== Number(e.target.dataset.todoId));
    // update main todos
    saveAllTodos(filteredTodo);
    filterTodosFunc();
}

function filterTodosFunc() {
    // هر زمان قصد اینو داشته باشیم که اقدامی در todo ها انجام دهیم، مثل حذف،
    // اضافه کردن، و تیک زدن یک todo باید این تابع را فراخوانی کنیم. چون به کمک
    // این تابع، قبل از هر اقدامی، فیلترینگ ها را انجام میدهیم.

    todoList.innerHTML = "";
    const toDosArr = getAllToDos();
    const todoFilteredArr = toDosArr.filter((todo) => {
        if (filterValue == "completed") return todo.isCompleted == true;
        else if (filterValue == "uncompleted") return todo.isCompleted == false;
        else return todo;
    })

    createTodosHtml(todoFilteredArr);
}


// local storage
function getAllToDos() {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    return savedTodos;
}

function saveTodo(toDo) {
    const savedTodos = getAllToDos();
    savedTodos.push(toDo);
    saveAllTodos(savedTodos);
    return savedTodos;
}

function saveAllTodos(toDosArr) {
    localStorage.setItem("todos", JSON.stringify(toDosArr));
}


// modal
// const showModalBtn = document.querySelector(".show-modal");
const closeModalBtn = document.querySelector(".close-modal");
const modal = document.querySelector(".modal");
const backdrop = document.querySelector(".backdrop");

function toggleModal(show) {
    modal.classList.toggle("hidden", !show);
    backdrop.classList.toggle("hidden", !show);
}

// showModalBtn.addEventListener("click", () => toggleModal(true));
closeModalBtn.addEventListener("click", () => toggleModal(false));
backdrop.addEventListener("click", () => toggleModal(false));

// Optional: Close modal with ESC key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        toggleModal(false);
    }
});
