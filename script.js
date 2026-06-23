document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ACADEMIC PLANNER SYSTEM ---
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    if (addTaskBtn && taskInput && taskList) {
        addTaskBtn.addEventListener('click', addTask);
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addTask();
        });
    }

    function addTask() {
        const text = taskInput.value.trim();
        if (!text) return;

        const li = document.createElement('li');
        li.className = 'task-item';

        const span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);

        const btnDiv = document.createElement('div');
        btnDiv.className = 'task-buttons';

        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Complete';
        completeBtn.style.backgroundColor = '#2ec4b6';
        completeBtn.style.color = 'white';
        completeBtn.onclick = () => li.classList.toggle('completed');

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.style.backgroundColor = '#e63946';
        deleteBtn.style.color = 'white';
        deleteBtn.onclick = () => li.remove();

        btnDiv.appendChild(completeBtn);
        btnDiv.appendChild(deleteBtn);
        li.appendChild(btnDiv);
        taskList.appendChild(li);

        taskInput.value = '';
    }

    // --- 2. CONTACT FORM VALIDATION ENGINE ---
    const contactForm = document.getElementById('contact-form');
    const formMsg = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            // Verification filters
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^\d+$/;

            if (!name || !email || !phone || !message) {
                formMsg.textContent = "Error: All input fields must be filled.";
                formMsg.style.color = "#e63946";
                return;
            }

            if (!emailPattern.test(email)) {
                formMsg.textContent = "Error: Please provide a valid email structure.";
                formMsg.style.color = "#e63946";
                return;
            }

            if (!phonePattern.test(phone)) {
                formMsg.textContent = "Error: Phone field must contain digits only.";
                formMsg.style.color = "#e63946";
                return;
            }

            // Valid Submission
            formMsg.textContent = "Form submitted successfully!";
            formMsg.style.color = "#2ec4b6";
            contactForm.reset();
        });
    }
});
