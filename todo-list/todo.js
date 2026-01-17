//adding object and giving it property name and duedate
const todoList = [
  { name: "make dinner", dueDate: "17-07-2025" },
  { name: "code", dueDate: "18-07-2025" },
];

renderTodoList(); //calling fn

function renderTodoList() {
  let todoListHTML = "";

  //using forEach instead of for loop
  todoList.forEach((todoObject, index) => {
    //using arrow fn
    const { name, dueDate } = todoObject;

    const html = `
    <div>${name}</div>
    <div> ${dueDate}</div>
    <button onclick="todoList.splice(${index},1)
    renderTodoList();" class="delete-btn js-delete-btn">Delete</button>
    
    `;
    todoListHTML += html;
  });

  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
  //to remove onclick on delete btn, we have to do it after code turns from string to html code, which happens after above line.
  //here we are not using queryselector since it only selects 1st one and there are multiple delete btns
  document.querySelectorAll(".js-delete-btn").forEach((deleteButton, index) => {
    deleteButton.addEventListener("click", () => {
      todoList.splice(index, 1);
      renderTodoList();
    });
  });
}

document.querySelector(".js-add-btn").addEventListener("click", () => {
  addTodo();
});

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
