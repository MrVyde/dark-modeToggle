import darkModeToggle from "./utils/dark-modeToggle.js";


document.addEventListener('DOMContentLoaded', () => {

    const toggleLogic = darkModeToggle.createDarkModeToggle();
    const checkbox = document.getElementById('darkmode');

    checkbox.addEventListener('change', () => {
    const isDark = toggleLogic.toggle();
    toggleLogic.getState();
    document.body.classList.toggle('dark', isDark);
    });
});


// another options that works using checkbox without import

// document.addEventListener('DOMContentLoaded', () => {
//   const checkbox = document.getElementById('darkmode');

//   if (!checkbox) return; // safety check

//   checkbox.addEventListener('change', () => {
//     const isDark = checkbox.checked;
//     document.body.classList.toggle('dark', isDark);
//   });
// });

