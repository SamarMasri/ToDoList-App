document.addEventListener('DOMContentLoaded', () => {

    const taskForm = document.getElementById('taskForm');
    const newTask = document.getElementById('newTask');
    const errorMsg = document.getElementById('errorMsg');
    const tasksList = document.getElementById('tasksList');

    const allBtn = document.getElementById('allBtn');
    const doneBtn = document.getElementById('doneBtn');
    
    const todoBtn = document.getElementById('todoBtn');

    const editTaskModal = document.getElementById('editTaskModal'); 
    const editTaskInput = document.getElementById('editTaskInput'); 
    const saveEditBtn = document.getElementById('saveEditBtn'); 
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    
    

    const deleteDoneBtn = document.getElementById('deleteDone');
    const deleteDoneAlert=document.getElementById('deleteDoneAlert');
    const confirmBtn=document.getElementById('confirmBtn');
    const cancelBtn=document.getElementById('cancelBtn');



    const deleteAllBtn = document.getElementById('deleteAll');
    const deleteAllAlert=document.getElementById('deleteAllAlert');
    const confirmAllBtn=document.getElementById('confirmAllBtn');
    const cancelAllBtn=document.getElementById('cancelAllBtn');


    const quoteEl = document.getElementById("quote");
    const authorEl = document.getElementById("author");


    
async function getDailyQuote() {
  try {
   
    quoteEl.textContent = "Loading quote...";
    authorEl.textContent = "";

    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    
    quoteEl.textContent = `"${data.quote}"`;
    authorEl.textContent = `— ${data.author}`;

  } catch (error) {
  
    console.error("Failed to fetch quote:", error);
    quoteEl.textContent = "\"The secret of getting ahead is getting started.\"";
    authorEl.textContent = "— Mark Twain";
  }
}


getDailyQuote();
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let taskToEdit = null;
    let currentFilter = 'all';

    newTask.addEventListener('input', () => {
        errorMsg.textContent = '';
    });


    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    
    function updateTasksList() {
        tasksList.innerHTML = '';

        let filteredTasks = tasks;

        if (currentFilter === 'done') {
            filteredTasks = tasks.filter(task => task.completed);
        } else if (currentFilter === 'todo') {
            filteredTasks = tasks.filter(task => !task.completed);
        }

        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            if (task.completed) li.classList.add('done');


            
            const checkboxBtn = document.createElement('input');
            checkboxBtn.type = 'checkbox';
            checkboxBtn.checked = task.completed;

            checkboxBtn.addEventListener('change', () => {
                const realTask = tasks.find(t => t.id === task.id);
                 realTask.completed = checkboxBtn.checked;
                saveTasks();
                updateTasksList();
            });

            const span = document.createElement('span');
            span.textContent = task.text;

            const renameBtn = document.createElement('button');
            renameBtn.textContent = '✏️';

            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete');

            const deleteIcon = document.createElement('img');
            deleteIcon.src = 'trash-10-256.ico';
            deleteIcon.alt = 'Delete';
            deleteIcon.width = 20;
            deleteIcon.height = 20;

            deleteBtn.appendChild(deleteIcon);

            deleteBtn.addEventListener('click', () => {
                 tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                updateTasksList();
            });

            li.appendChild(span);
            li.appendChild(checkboxBtn);
            li.appendChild(renameBtn);
            li.appendChild(deleteBtn);
            tasksList.appendChild(li);

           
            renameBtn.addEventListener('click', () => {
                taskToEdit = task.id; 
                editTaskInput.value = task.text; 
                editTaskModal.style.display = "flex"; 
            });
        });
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = newTask.value.trim();

        if (text === '') {
            errorMsg.textContent = 'Task cannot be empty.';
            return;
        }

        if (!isNaN(text[0])) {
            errorMsg.textContent = 'Task cannot start with a number.';
            return;
        }
        if (text.length <= 5) {
            errorMsg.textContent = 'Task must be at least 5 characters long.';
            return;
        }

        tasks.push({
               id: Date.now(),
                 text,
                completed: false
});

        saveTasks();
        updateTasksList();
        newTask.value = '';
    });

saveEditBtn.addEventListener('click', () => {
    const newText = editTaskInput.value.trim();

    if (newText === '') {
        alert('Task cannot be empty.');
        return;
    }

    if (!isNaN(newText[0])) {
        alert('Task cannot start with a number.');
        return;
    }

    if (newText.length <= 5) {
        alert('Task must be at least 5 characters long.');
        return;
    }

    if (taskToEdit !== null) {
       const realTask = tasks.find(t => t.id === taskToEdit);
       realTask.text = newText;
       saveTasks();
       updateTasksList();
       editTaskModal.style.display = "none"; 
       taskToEdit = null; 
    }
});

   
    cancelEditBtn.addEventListener('click', () => {
        editTaskModal.style.display = "none";
        taskToEdit = null;
    });

    updateTasksList();

    

    
    deleteDoneBtn.addEventListener('click', () => {

        deleteDoneAlert.style.display='flex';
        
        
    });

    confirmBtn.addEventListener('click',() => {
         deleteDoneAlert.style.display='none';
         tasks = tasks.filter(task => !task.completed);
        saveTasks();
        updateTasksList();
    });

    cancelBtn.addEventListener('click', ()=>{
           deleteDoneAlert.style.display='none';
           
    });







    
   deleteAllBtn.addEventListener('click', () => {


        deleteAllAlert.style.display='flex';

       
    });

   confirmAllBtn.addEventListener('click',()=>{
    
    tasks = [];
    saveTasks();
    updateTasksList();
    deleteAllAlert.style.display='none';

   });
   cancelAllBtn.addEventListener('click',()=>{
 deleteAllAlert.style.display='none';


   });
   allBtn.addEventListener('click', () => {
    currentFilter = 'all';
    updateTasksList();
});

    doneBtn.addEventListener('click', () => {
        currentFilter = 'done';
        updateTasksList();
    });

    todoBtn.addEventListener('click', () => {
        currentFilter = 'todo';
        updateTasksList();
    });
});



