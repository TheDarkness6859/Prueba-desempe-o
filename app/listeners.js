//Functions
import { toggleForm, signFormData, loginFormData, logOutRest} from "./index.js";

//Elements of loginForm:
import { loginRedirect, loginForm } from "./elements.js";

//Elements of signForm:
import { signRedirect, signForm } from "./elements.js";

//Elements of Users:
import { logOut } from "./elements.js";

//Buttons of form task
import { addTask, closeTask, modalOverlay, btnAdd, profile} from "./elements.js";

//Functions for user page
import { saveTasks, toggleAdd, toggleRemove } from "./functions.js";

//API use.
import { dataBase, deleteTask } from "./api.js";

//Task form information
import { titleTask, descTask, statusTask, editId } from "./elements.js";

//Cards container
import { cardContainer } from "./elements.js";

export function initListeners(){
    //Verify if all the buttons exists.

    if(loginRedirect && signRedirect){ //Verify to change the forms (Sign and Login).
        loginRedirect.addEventListener("click", toggleForm);
        signRedirect.addEventListener("click", toggleForm);
    }

    if(signForm){ //Confirm the creation of a new user.
        signForm.addEventListener("submit", (e) =>{
            e.preventDefault();
            signFormData();
        })
    }

    if(loginForm){ //Confirm the login of the user.
        loginForm.addEventListener("submit", (e) =>{
            e.preventDefault();
            loginFormData();
        })
    }

    if(logOut){ //Confirm the log out of the user.
        logOut.addEventListener("click", (e) =>{
            e.preventDefault()
            logOutRest()
        })
    }

    if(btnAdd){ //Open the form.
        btnAdd.addEventListener("click", () => {
            toggleRemove(false)
        })
    }

    if(closeTask){ //Close the form.
        closeTask.addEventListener("click", toggleAdd())
    }

    if(modalOverlay){ //Verify when you click the background and close the form.
        modalOverlay.addEventListener("click", (e) =>{
            if(e.target === modalOverlay){
                toggleAdd()
            }
        })
    }

    if(addTask){ //Add task on the API
        addTask.addEventListener("submit",(e) =>{
            e.preventDefault();
            saveTasks()
        })
    }

    if(cardContainer){ //Delete task on the API.
        cardContainer.addEventListener("click", async (e) =>{
            const id = e.target.getAttribute("data-id");
            
            if(e.target.classList.contains("btn-Delete")){
                
                if(confirm("¿You want delete it?")){
                    await deleteTask(id);
                    e.target.closest(".col-12").remove();
                }
            }
        })
    }

    if(cardContainer){ //Edit task on the API.
    cardContainer.addEventListener("click", async (e) =>{
        const id = e.target.getAttribute("data-id");

        if(e.target.classList.contains("btn-Edit")){
            const data = await dataBase()
            const ids = data.find(t => t.id === id)

            if(ids){
                editId.value = ids.id;
                titleTask.value = ids.title;
                statusTask.value = ids.status;
                descTask.value = ids.description;
                toggleRemove(true);
            }

        }
    })
    }

    if(profile){ //Redirect the user to the profile
        profile.addEventListener("click", () =>{
            window.location.href = "../templates/userProfile.html"
        })
    }
}