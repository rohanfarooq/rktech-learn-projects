const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const count = document.querySelector("#count");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  todos.forEach(function (todo, index) {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const text = document.createElement("span");
    text.textContent = todo.text;
    text.addEventListener("click", function () {
      todos[index].done = !todos[index].done;
      save();
      render();
    });

    const removeButton = document.createElement("button");
    removeButton.textContent = "Delete";
    removeButton.addEventListener("click", function () {
      todos.splice(index, 1);
      save();
      render();
    });

    li.append(text, removeButton);
    list.append(li);
  });

  const left = todos.filter((todo) => !todo.done).length;
  count.textContent = left + (left === 1 ? " task left" : " tasks left");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;

  todos.push({ text: text, done: false });
  save();
  render();
  input.value = "";
});

render();
