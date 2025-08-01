console.log('✅ Renderer loaded');

let tasks = [];
let editingTaskId = null;

window.onload = () => {
  const filterDropdown = document.getElementById('filterStatus');
  const sortDropdown = document.getElementById('sortOption');
  const themeToggle = document.getElementById('themeToggle');

  if (!themeToggle) {
    console.warn('⚠️ themeToggle not found!');
  } else {
    // Load saved theme
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark');
      themeToggle.checked = true;
    }

    // Toggle event
    themeToggle.addEventListener('change', () => {
      if (themeToggle.checked) {
        document.body.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // ✅ Add Task Function
  window.addTask = () => {
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const dueDate = document.getElementById('dueDate').value;
    const priority = document.getElementById('priority').value;
    const status = document.getElementById('status').value;

    if (!title.trim()) return;

    if (editingTaskId !== null) {
      const taskIndex = tasks.findIndex(t => t.id === editingTaskId);
      if (taskIndex !== -1) {
        tasks[taskIndex] = { id: editingTaskId, title, description, dueDate, priority, status };
      }
      editingTaskId = null;
    } else {
      const newTask = { id: Date.now(), title, description, dueDate, priority, status };
      tasks.push(newTask);
    }

    saveTasks();
    renderTasks();
    clearForm();
  };

  function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  const filterStatus = document.getElementById('filterStatus')?.value || 'all';
  const sortOption = document.getElementById('sortOption')?.value || 'none';

  let filteredTasks = [...tasks];

  if (filterStatus !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.status === filterStatus);
  }

  if (sortOption === 'priority') {
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    filteredTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  } else if (sortOption === 'dueDate') {
    filteredTasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  filteredTasks.forEach(task => {
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task';
    taskDiv.innerHTML = `
      <strong>${task.title}</strong> - ${task.description}<br>
      Due: ${task.dueDate} | 
      <span class="badge ${task.priority}">${task.priority}</span> | 
      Status: ${task.status}
      <br>
      <button onclick="editTask(${task.id})">Edit</button>
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;
    taskList.appendChild(taskDiv);
  });
}


  function clearForm() {
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('dueDate').value = '';
    document.getElementById('priority').value = 'medium';
    document.getElementById('status').value = 'pending';
  }

  window.editTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    editingTaskId = id;
    document.getElementById('title').value = task.title;
    document.getElementById('description').value = task.description;
    document.getElementById('dueDate').value = task.dueDate;
    document.getElementById('priority').value = task.priority;
    document.getElementById('status').value = task.status;
  };

  window.deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  };

  function saveTasks() {
    window.electronAPI.saveTasks(tasks);
  }

  window.electronAPI.loadTasks((loadedTasks) => {
    tasks = loadedTasks;
    renderTasks();
  });

  window.electronAPI.requestTasks();

  filterDropdown.addEventListener('change', renderTasks);
  sortDropdown.addEventListener('change', renderTasks);
};
// ✅ Theme toggle functionality
window.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) {
    console.warn('⚠️ themeToggle not found!');
    return;
  }

  // Load saved theme
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeToggle.checked = true;
  }

  // Toggle logic
  themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  });
});


