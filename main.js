const createInputElem = document.querySelector("#todo-form input");
const createBtnElem = document.querySelector("#todo-form button");
const todoListElem = document.querySelector("#todo-list");


const createTask = (e) => {
    e.preventDefault();

    // Берём текст и убираем лишние пробелы
    const text = createInputElem.value.trim();

    if (!text) {
        alert("Пожалуйста, введите текст задачи.");
        createInputElem.value = "";
        createInputElem.focus();
        return;
    }

    const task = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    task.append(checkbox);

    const name = document.createElement("span");
    name.innerText = text;
    task.append(name);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    task.append(deleteBtn);


    todoListElem.append(task);

    createInputElem.value = "";
    createInputElem.focus();

    deleteBtn.addEventListener("click", function () {

        task.remove();
    });

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            task.classList.add("completed");
            alert(`Задача "${name.innerText}" успешно выполнена`);
        } else {
            task.classList.remove("completed");
        }
    });
};

createBtnElem.closest("form")?.addEventListener("submit", createTask);
createBtnElem.addEventListener("click", createTask);
