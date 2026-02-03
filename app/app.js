import { dataBase, dataBaseUsers } from "./api.js";

import { initListeners } from "./listeners.js";

import { renderCards} from "./functions.js";

import { guardian } from "./index.js";

//confirm if the user is loged and redirect (guardian)
export const isLogin = window.location.pathname.includes("index.html") || window.location.pathname === ("/") || window.location.pathname === "";
export const currentUser = localStorage.getItem("Current_User")

dataBase()
dataBaseUsers()
initListeners()
renderCards()
guardian()