
let inputbox = document.getElementById('input-box');
let listcontainer = document.getElementById('list-container');
let addBtn = document.getElementById('addBtn');

// Reference to todos node in Firebase
let todosRef = database.ref('todos');

// Function to add a task
function addTask() {
    if (inputbox.value === '') {
        alert("You must write something");
    } else {
        let newTodo = {
            task: inputbox.value,
            checked: false
        };
        todosRef.push(newTodo); 
        inputbox.value = '';
    }
}

// Listen for changes in Firebase and update UI
todosRef.on('value', function(snapshot) {
    listcontainer.innerHTML = ''; // Clear list
    snapshot.forEach(function(childSnapshot) {
        let li = document.createElement("li");
        li.innerHTML = childSnapshot.val().task;
        li.setAttribute('data-id', childSnapshot.key);

        // Apply checked class if true
        if (childSnapshot.val().checked) {
            li.classList.add("checked");
        }

        // Create delete button
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);

        listcontainer.appendChild(li);
    });
});

// Handle click on LI or Span
listcontainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        let id = e.target.getAttribute('data-id');
        let checked = e.target.classList.toggle("checked");
        todosRef.child(id).update({ checked: checked });
    } else if (e.target.tagName === "SPAN") {
        let id = e.target.parentElement.getAttribute('data-id');
        todosRef.child(id).remove();
    }
});

// Enter key to add task
inputbox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
});



