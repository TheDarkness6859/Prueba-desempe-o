import { dataPostUser, dataBaseUsers } from "./api.js";

//Elements of loginForm
import { loginSection , loginEmail, loginSelect, loginMessage } from "./elements.js";

//Elements of SignForm
import { signSection , signForm, signName, signEmail, signMessage} from "./elements.js";

import { isLogin, currentUser } from "./app.js";

//Function for verify if the user is in 
export function guardian(){
    
    if(isLogin && currentUser){
        const userObj = JSON.parse(localStorage.getItem("Current_User"));
        if(userObj.rol === "admin"){
            window.location.href = "../templates/dashboard.html";
        }
        else{
            window.location.href = "../templates/user.html";    
        }
    }

    //confirm if the user is not loged and redirect (guardian)
    if(!isLogin && !currentUser){
        window.location.href = "../index.html"
    }

}

//Function that use for toggle the forms Login/SignUp
export function toggleForm(){
    if(loginSection && signSection){
        loginSection.classList.toggle("hidden-Form");
        signSection.classList.toggle("hidden-Form");
    }
}

//Get the value of the SignForm and use it for create a newUser
export async function signFormData(){

    const currentUsers = await dataBaseUsers()

    const newUser = { id : Date.now(),
                      email : signEmail.value,
                      rol: "user",
                      user: signName.value}

    const exist = currentUsers.some(user => user.email === newUser.email)

    if(exist){
        signMessage.style.color = "red";
        signMessage.textContent = "Emai loged";
        setTimeout(() =>{
            signMessage.textContent = "";
        }, 3000)
    }
    else{
        dataPostUser(newUser);
        signMessage.style.color = "green";
        signMessage.textContent = "Account created correctly, you can login";
        setTimeout(() =>{
            signMessage.textContent = "";
        }, 3000);       
        signForm.reset();
    }
}

//Fuction that use for find if the user exist and Login
export async function loginFormData(){

    const currentUsers = await dataBaseUsers()
    const found = currentUsers.find(user => user.email === loginEmail.value && user.rol === loginSelect.value);

    if(found){
        localStorage.setItem("Current_User", JSON.stringify(found));
        loginMessage.style.color = "green";
        loginMessage.textContent = `welcome ${found.user}`;
        if(found.rol === "admin"){
            setTimeout(() => {
                window.location.href = "../templates/dashboard.html"
            })
        }
        else{
            setTimeout(() => {
                window.location.href = "../templates/user.html"
            })            
        }
    }
    else{
        loginMessage.style.color = "red";
        loginMessage.textContent = "Email or Rol Wrong";
        loginEmail.value = "";
        setTimeout(() => {
            loginMessage.textContent = "";
        }, 2000);
    }
}

//Log out user
export function logOutRest(){
    const confirm = window.confirm("You want to log out?")

    if(confirm){
        localStorage.removeItem("Current_User");
        window.location.href = "../index.html";
    }
}