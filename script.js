alert("JS is working")
// const theme = document.querySelector("#theme-button");
// const html = document.documentElement;
// const themeIcon = document.getElementById("theme-icon");

// const todoBody = document.getElementById("todo-body");
// const todoInput = document.getElementById("todo-input");
// const todoAddButton = document.getElementById("add-button");
// const allTab = document.querySelector(".all-tab");
// const activeTab = document.querySelector(".active-tab");
// const completedTab = document.querySelector(".completed-tab");
// const todoCounter = document.querySelector(".todo-counter");
// const clearCompleted = document.querySelector(".clear-completed");

// let todos = [];

// // Render All Todos

// function render(renderType) {
//   todoBody.innerHTML = "";
//   const storedTodos = localStorage.getItem("todos")
//   const savedTodos = storedTodos ? JSON.parse(storedTodos) : [];
//   if(savedTodos === []) {return;}
//   savedTodos.forEach((todo) => {
//     if (renderType === "active" && todo.done) {
//       return;
//     } else if (renderType === "completed" && todo.done === false) {
//       return;
//     }
//     const todoItem = document.createElement("div");
//     todoItem.classList.add("todo-item");
//     todoItem.setAttribute("id", todo.id);
//     todoItem.innerHTML = todo.content;
//     const todoText = todoItem.querySelector(".todo-text"),
//       todoCheck = todoItem.querySelector(".todo-check");
//     if (todo.done) {
//       todoText.classList.add("checked");
//       todoCheck.classList.add("checked");
//     } else {
//       todoText.classList.remove("checked");
//       todoCheck.classList.remove("checked");
//     }
//     todoBody.appendChild(todoItem);
//   });
//   checkTodos();
//   updateCounter();
// }
// render();
// allTab.addEventListener("click", () => {
//   render();
//   allTab.classList.add("active");
//   activeTab.classList.remove("active");
//   completedTab.classList.remove("active");
// });
// activeTab.addEventListener("click", () => {
//   render("active");
//   allTab.classList.remove("active");
//   activeTab.classList.add("active");
//   completedTab.classList.remove("active");
// });
// completedTab.addEventListener("click", () => {
//   render("completed");
//   allTab.classList.remove("active");
//   activeTab.classList.remove("active");
//   completedTab.classList.add("active");
// });
// clearCompleted.addEventListener("click", () => {
//   const clearedTodos = JSON.parse(localStorage.getItem("todos")).filter(
//     (todo) => !todo.done
//   );
//   localStorage.setItem("todos", JSON.stringify(clearedTodos));
//   render();
//   allTab.classList.add("active");
//   activeTab.classList.remove("active");
//   completedTab.classList.remove("active");
// });

// allTab.addEventListener("click", () => {});

// function checkTodos() {
//   const hasTodos = document.querySelectorAll(".todo-item").length > 0;
//   const noTodoText = document.querySelector(".no-todo-text");

//   if (hasTodos) {
//     if (noTodoText) {
//       noTodoText.remove();
//     }
//   } else if (document.querySelectorAll(".todo-item").length === 0) {
//     if (!noTodoText) {
//       const noToDoEl = document.createElement("h3");
//       noToDoEl.classList.add("no-todo-text");
//       noToDoEl.textContent = "No todos yet!";
//       todoBody.appendChild(noToDoEl);
//     }
//   }
// }

// function updateCounter() {
//   const storedTodos = localStorage.getItem("todos")
//   const savedTodos = storedTodos ? JSON.parse(storedTodos) : [];
//   if(savedTodos.length === 0) {return}
//   const count = JSON.parse(localStorage.getItem("todos")).filter(
//     (todo) => todo.done === false
//   ).length;
//   todoCounter.textContent = count;
// }

// todoBody.addEventListener("click", (e) => {
//   if (
//     e.target.className === "todo-delete-button" ||
//     e.target.className === "delete-image"
//   ) {
//     const todoItem = e.target.closest(".todo-item");
//     todoItem.remove();

//     const updatedTodos = JSON.parse(localStorage.getItem("todos")).filter(
//       (todoLS) => todoItem.getAttribute("id") !== todoLS.id
//     );
//     localStorage.setItem("todos", JSON.stringify(updatedTodos));
//     checkTodos();
//     updateCounter();
//   }
//   if (
//     e.target.className === "todo-check" ||
//     e.target.className === "todo-check-icon"
//   ) {
//     const todoItem = e.target.closest(".todo-item");
//     const todoText = todoItem.querySelector(".todo-text");
//     const todoCheckButton = todoItem.querySelector(".todo-check");
//     todoText.classList.toggle("checked");
//     todoCheckButton.classList.toggle("checked");
//     const updatedTodoArray = JSON.parse(localStorage.getItem("todos"));
//     const clickedTodoId = JSON.parse(localStorage.getItem("todos")).findIndex(
//       (todoLS) => todoLS.id === todoItem.getAttribute("id")
//     );
//     if (updatedTodoArray[clickedTodoId].done === true) {
//       updatedTodoArray[clickedTodoId].done = false;
//     } else {
//       updatedTodoArray[clickedTodoId].done = true;
//     }
//     if (clickedTodoId !== -1) {
//       localStorage.setItem("todos", JSON.stringify(updatedTodoArray));
//     }
//     updateCounter();
//   }
// });

// // Todo Setup
// todoAddButton.addEventListener("click", () => {
//   if (todoInput.value === "") {
//     alert("Please enter a todo...");
//   } else {
//     const todoItem = document.createElement("div");
//     const randomID = Date.now() + "-" + (Math.random() * 400).toFixed(4);
//     todoItem.classList.add("todo-item");
//     todoItem.setAttribute("id", randomID);
//     const newTodoContent = `
//             <button class="todo-check">
//               <img src="./images/icon-check.svg" class="todo-check-icon" />
//             </button>
//             <span class="todo-text">${todoInput.value}</span>
//             <div class="todo-delete-container">
//               <button class="todo-delete-button">
//                 <img src="./images//icon-cross.svg" class="delete-image" />
//               </button>
//             </div>
//         `;
//     todoItem.innerHTML = newTodoContent;
//     todoBody.appendChild(todoItem);
//     const todoObj = {
//       id: randomID,
//       done: false,
//       content: newTodoContent,
//     };

//     if (JSON.parse(localStorage.getItem("todos")).length > 0) {
//       todos = JSON.parse(localStorage.getItem("todos"));
//     }
//     todos.push(todoObj);
//     localStorage.setItem("todos", JSON.stringify(todos));

//     checkTodos();
//     updateCounter();
//     todoInput.value = "";
//   }
// });
// // Delete Functionallity

// // Theme Setup
// const getSavedTheme = () => {
//   return localStorage.getItem("theme") || "dark";
// };

// const setTheme = (theme) => {
//   localStorage.setItem("theme", theme);
//   html.setAttribute("data-theme", theme);
//   changeThemeButtonIcon(theme);
// };

// const changeThemeButtonIcon = (theme) => {
//   if (theme === "dark") {
//     themeIcon.src = "./images/icon-sun.svg";
//   } else {
//     themeIcon.src = "./images/icon-moon.svg";
//   }
// };

// const initializeTheme = () => {
//   const currentTheme = getSavedTheme();
//   setTheme(currentTheme);
// };

// theme.addEventListener("click", () => {
//   const currentTheme = getSavedTheme();
//   const newTheme = currentTheme === "dark" ? "light" : "dark";
//   setTheme(newTheme);
// });

// document.addEventListener("DOMContentLoaded", () => {
//   initializeTheme();
// });
