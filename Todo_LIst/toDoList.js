 const mainTodoElem = document.querySelector(".todo-lists-elem");
    const inputValue = document.getElementById("inputValue");
    const addBtn = document.querySelector(".btn");

    // ===============================
    // Local Storage Helpers
    // ===============================
    const getTodoListFromLocal = () => {
        return JSON.parse(localStorage.getItem("todoList")) || [];
    };

    const setTodoListToLocal = (list) => {
        localStorage.setItem("todoList", JSON.stringify(list));
    };

    let localTodoList = getTodoListFromLocal();

    // ===============================
    // Add Todo to UI
    // ===============================
    const addTodoDynamicElement = (todo) => {
        const divElement = document.createElement("div");
        divElement.classList.add("main_todo_div");

        divElement.innerHTML = `
            <li>${todo}</li>
            <button class="delete-btn">Delete</button>
        `;

        mainTodoElem.appendChild(divElement);
    };

    // ===============================
    // Add Todo
    // ===============================
    const addTodoList = (e) => {
        e.preventDefault();

        const todoValue = inputValue.value.trim();
        if (todoValue === "") return;

        if (!localTodoList.includes(todoValue)) {
            localTodoList.push(todoValue);
            setTodoListToLocal(localTodoList);
            addTodoDynamicElement(todoValue);
        }

        inputValue.value = "";
    };

    // ===============================
    // Show Todos on Page Load
    // ===============================
    const showTodoList = () => {
        localTodoList.forEach((todo) => {
            addTodoDynamicElement(todo);
        });
    };

    showTodoList();

    // ===============================
    // Remove Todo (UI + LocalStorage)
    // ===============================
    mainTodoElem.addEventListener("click", (e) => {
        if (!e.target.classList.contains("delete-btn")) return;

        const todoDiv = e.target.parentElement;
        const todoText = todoDiv.querySelector("li").innerText;

        // Remove from array
        localTodoList = localTodoList.filter(
            (item) => item !== todoText
        );

        // Update localStorage
        setTodoListToLocal(localTodoList);

        // Remove from UI (NO REFRESH)
        todoDiv.remove();
    });

    addBtn.addEventListener("click", addTodoList);