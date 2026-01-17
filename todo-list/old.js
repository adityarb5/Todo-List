//adding object and giving it property name and duedate
const todoList = [
  { name: "make dinner", dueDate: "17-07-2025" },
  { name: "code", dueDate: "18-07-2025" },
];

renderTodoList(); //calling fn

function renderTodoList() {
  let todoListHTML = "";

   for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    //const name = todoObject.name;
    //const dueDate = todoObject.dueDate;
    const { name, dueDate } = todoObject;
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick="
        todoList.splice(${i}, 1);
        renderTodoList();
      " class="delete-todo-button">Delete</button> 
    `;
    todoListHTML += html;
  }

  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
}

function addTodo() {
  const inputElement = document.querySelector(".js-name-input"); //gets access to value filled in input
  const name = inputElement.value;

  const dueInputElement = document.querySelector(".js-due-date-input");
  const dueDate = dueInputElement.value;

  todoList.push({
    name: name,
    dueDate: dueDate,
  }); //adds value in end of array, here name value is inputElement.value & dueDate = dueInputElement.value

  inputElement.value = ""; //will empty textbox after clicking add

  renderTodoList();
}
