//Import elements for interact with it.
import { addTask, titleTask, descTask ,statusTask, modalOverlay, cardContainer, formTitle, editId, addMessage, saveTask} from "./elements.js";

//Import functions of the APIs
import { dataBase, dataBaseUsers, dataPost, editTask } from "./api.js";

//Remove de class from the form called hidden-form.
export function toggleRemove(edit = false){
    modalOverlay.classList.remove("hidden-Form");
    formTitle.innerText = edit ? "Edit Your Task" : "Add Your Task"
    saveTask.innerText = edit ? "Update" : "Add"
}

//Add de class from the form called hidden-form.
export function toggleAdd(){
    modalOverlay.classList.add("hidden-Form");
    addTask.reset()
}

//Function for save the tasks or edit.
export async function saveTasks(){

    const currentTasks = await dataBase()

    const isEdit = editId.value;
    const taskData = {
        title: titleTask.value.toLowerCase(),
        status: statusTask.value.toLowerCase(),
        description: descTask.value.toLowerCase()
    }

    const exist = currentTasks.some(task => task.title.toLowerCase() === taskData.title.toLowerCase() && task.id != isEdit);
    
    if(exist){
        addMessage.textContent ="The Task title already exists!";
        addMessage.style.color = "red";
        setTimeout(() => {
            addMessage.textContent= "";
        }, 3000);
        return
    }

    try {
        if(isEdit){
            editTask(isEdit, taskData)
        }
        else{
            dataPost(taskData);
        }
        toggleAdd()
    } catch (error) {
        console.log(error)
    }
}

//FUnction for render the cards of Tasks.
export async function renderCards() {
    const currentCards = await dataBase()
    cardContainer.innerHTML = "";
    
    currentCards.forEach(element => {

        const colWrapper = document.createElement("div");
        colWrapper.className = "col-12 col-md-4 col-lg-3";

        const cardTask = document.createElement("div");
        cardTask.className = "card h-100 shadow border-0"
        
        cardTask.innerHTML= `
                                <article class="task-card p-3">
                                    <h3 class="fw-bold border-bottom pb-2">${element.title}</h3>
                                    <p class="flex-grow-1 small text-muted">${element.description}</p>
                                    <span class="priority-tag priority-${element.status}">${element.status}</span>
                                    <div class="mt-2">
                                        <label for="status-${element.status}" class="small fw-bold">Status:</label>
                                        <select id="status-${element.status}" class="form-select py-3 form-select-sm mt-1 dataFormTask">
                                            <option value='pending'>Pending</option>
                                            <option value='process'>In process</option>
                                            <option value='complete'>Complete</option>
                                        </select>
                                </article>`
        
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-Interactive text-center fw-bold fs-5 btn-Delete";
        deleteBtn.setAttribute("data-id", element.id)
        deleteBtn.innerText = "Delete"

        const editBtn = document.createElement("button");
        editBtn.className = "btn btn-Interactive text-center fw-bold fs-5 btn-Edit";
        editBtn.setAttribute("data-id", element.id)
        editBtn.innerText = "Edit"

        cardTask.appendChild(deleteBtn)
        cardTask.appendChild(editBtn)
        colWrapper.appendChild(cardTask)
        cardContainer.appendChild(colWrapper);
    });
}
