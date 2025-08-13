const taskList = document.getElementById("taskList");
const newTask = document.getElementById("newTask");
const searchTask = document.getElementById("searchTask");

function addTask() {
    if (newTask.value.trim() === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${newTask.value}</span>
        <button onclick="deleteTask(this)">Delete</button>
    `;
    taskList.appendChild(li);
    newTask.value = "";
}

function deleteTask(button) {
    const li = button.parentElement;
    li.remove();
}

searchTask.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(task => {
        const text = task.innerText.toLowerCase();
        task.style.display = text.includes(query) ? "flex" : "none";
    });
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'Thanks for getting in touch 😊',
      showConfirmButton: false,
      timer: 2000
    });

    // optional: reset form fields
    this.reset();
});


// Avatar upload preview
document.getElementById('avatarUpload').addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (evt) {
      document.getElementById('avatarPreview').src = evt.target.result;
    };
    reader.readAsDataURL(file);
  }
});

