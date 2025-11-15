




const taskInput = document.getElementById('task-input');
const dueDateInput = document.getElementById('due-date');
const addTaskButton = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const completedList = document.getElementById('completed-list');

addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if (taskText && dueDate) {
        const listItem = document.createElement('li');
        const taskContent = document.createElement('div');
        taskContent.classList.add('task-item');

        const taskName = document.createElement('span');
        taskName.textContent = taskText;

        const taskDue = document.createElement('small');
        taskDue.textContent = `Due: ${new Date(dueDate).toLocaleDateString()}`;

        taskContent.appendChild(taskName);
        taskContent.appendChild(taskDue);

        const taskActions = document.createElement('div');
        taskActions.classList.add('task-actions');

        const completeButton = document.createElement('button');
        completeButton.textContent = 'Complete';
        completeButton.addEventListener('click', () => {
            listItem.remove();
            completedList.appendChild(listItem);
            completeButton.remove();
        });

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => {
            listItem.remove();
        });

        taskActions.appendChild(completeButton);
        taskActions.appendChild(deleteButton);

        listItem.appendChild(taskContent);
        listItem.appendChild(taskActions);

        taskList.appendChild(listItem);

        taskInput.value = '';
        dueDateInput.value = '';
    } else {
        alert('Please enter a task and select a due date.');
    }
});
