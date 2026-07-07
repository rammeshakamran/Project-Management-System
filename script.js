
let taskArray = JSON.parse(localStorage.getItem("myTasks")) || [];
function Login() {
    let emailInput = document.getElementById("email").value;
    let passwordInput = document.getElementById("password").value;
    let errorText = document.getElementById("login-error");

    let correctEmail = "admin@gmail.com";
    let correctPassword = "12345";

    if (emailInput == "" || passwordInput == "") {
        errorText.innerText = "Please fill both fields!";
        errorText.style.display = "block";
        return;
    }

    if (emailInput != correctEmail || passwordInput != correctPassword) {
        errorText.innerText = "Invalid email or password!";
        errorText.style.display = "block";
    } else {
        errorText.style.display = "none";
        document.getElementById("login-box").style.display = "none"; // Login form chhupao
        document.getElementById("Dashboard").style.display = "block"; // Dashboard dikhao
        
        // LOGIN HONE KE BAAD TASKS DIKHAO (Yahan yeh bilkul sahi chalega)
        showTasks(); 
    }
}

function addTask() {
    let titleValue = document.getElementById("title").value;
    let employeeValue = document.getElementById("employee").value;
    let priorityValue = document.getElementById("priority").value;
    let statusValue = document.getElementById("status").value;
    let startDateValue = document.getElementById("startDate").value;
    let dueDateValue = document.getElementById("dueDate").value;
    let errorBox = document.getElementById("error-text");
    if (titleValue == "" || employeeValue == "" || startDateValue == "" || dueDateValue == "") {
        errorBox.innerText = "Please fill all fields!";
        errorBox.style.display = "block";
        return;
    }
    
    if (dueDateValue < startDateValue) {
        errorBox.innerText = "Due date cannot be before start date!";
        errorBox.style.display = "block";
        return;
    }
    errorBox.style.display = "none";

    let singleTask = {
        title: titleValue,
        employee: employeeValue,
        priority: priorityValue,
        status: statusValue,
        startDate: startDateValue,
        dueDate: dueDateValue
    };

    taskArray.push(singleTask);
    localStorage.setItem("myTasks", JSON.stringify(taskArray));
    document.getElementById("title").value = "";
    document.getElementById("employee").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("dueDate").value = "";

    showTasks();
}
function showTasks() {
    let listDiv = document.getElementById("tasklist");
    if (!listDiv) return; // Agar HTML na mile toh code crash na ho
    
    listDiv.innerHTML = ""; // Purani list saaf karo

    let totalCount = taskArray.length;
    let completedCount = 0;
    let pendingCount = 0;
   
    for (let i = 0; i < taskArray.length; i++) {
        let currentTask = taskArray[i];

        if (currentTask.status == "Completed") {
            completedCount++;
        } else {
            pendingCount++;
        }

        listDiv.innerHTML += `
            <div class="task-card" style="background-color: white; border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; border-radius: 5px;">
                <h3>${currentTask.title}</h3>
                <p><strong>Employee:</strong> ${currentTask.employee}</p>
                <p><strong>Priority:</strong> ${currentTask.priority} | <strong>Status:</strong> ${currentTask.status}</p>
                <p><small>Timeline: ${currentTask.startDate} to ${currentTask.dueDate}</small></p>
            </div>
        `;
    }

    document.getElementById("total").innerText = totalCount;
    document.getElementById("completed").innerText = completedCount;
    document.getElementById("pending").innerText = pendingCount;
}