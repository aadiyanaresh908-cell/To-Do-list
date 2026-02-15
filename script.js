const form = document.querySelector('.input-field');
const input = document.querySelector('input');
const taskList = document.querySelector('.task-list');


// ADD TASK
function addTask(event) {
    event.preventDefault();

    const inputValue = input.value.trim();
    if (inputValue === "") return;

    const listItem = document.createElement('li');

    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task-info');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const taskName = document.createElement('span');
    taskName.innerText = inputValue;

    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = '<i class="fas fa-trash"></i>';

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(taskName);

    listItem.appendChild(taskDiv);
    listItem.appendChild(deleteButton);

    taskList.appendChild(listItem);

    input.value = "";
}


// DELETE + EDIT
function taskModify(event) {
    const clickedEle = event.target;

    // ===== DELETE =====
    if (
        clickedEle.classList.contains('fa-trash') ||
        clickedEle.tagName.toLowerCase() === 'button'
    ) {
        const task = clickedEle.closest('li');
        if (task) task.remove();
        return;
    }

    // ===== EDIT =====
    if (clickedEle.tagName.toLowerCase() === 'span') {
        const oldText = clickedEle.innerText;

        clickedEle.innerHTML =
            `<input class="edit-input" type="text" value="${oldText}" />`;

        const editInput = clickedEle.querySelector('input');
        editInput.focus();

        editInput.addEventListener('blur', () => {
            clickedEle.innerText = editInput.value;
        });
    }
}
function taskModify(event){
    const clickedEle = event.target;

    // MARK TASK COMPLETE
if (clickedEle.type === "checkbox") {
    const taskText = clickedEle.nextElementSibling;

    if (clickedEle.checked) {
        taskText.style.textDecoration = "line-through";
        taskText.style.opacity = "0.6";
    } else {
        taskText.style.textDecoration = "none";
        taskText.style.opacity = "1";
    }
}
}


form.addEventListener('submit', addTask);
taskList.addEventListener('click', taskModify);
