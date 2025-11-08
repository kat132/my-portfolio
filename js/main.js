const btnDarkMode = document.querySelector (".dark-style");

//Проверка тёмной темы в Localstorage
if(localStorage.getItem('darkMode') ==='dark') {
    btnDarkMode.classList.add("dark-style--active");
    document.body.classList.add("dark");
}

//проверка тёмной темы на уровне системных настроек
if (window.matchMedia && window.matchMedia("(prefer-color-scheme:dark)").matches) {
   btnDarkMode.classList.add("dark-style--active");
    document.body.classList.add("dark"); 
}




btnDarkMode.onclick = function () {
    
btnDarkMode.classList.toggle("dark-style--active");
const isDark = document.body.classList.toggle('dark');

if (isDark) {
    localStorage.setItem("darkMode","dark");
}
else {
  localStorage.setItem("darkMode","light" ) ; 
}
}
    
    
