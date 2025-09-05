const fab = document.getElementById('fab');
const options = document.getElementById('fab-options');

fab.addEventListener('click', () => {
    options.classList.toggle('active');
    fab.textContent = options.classList.contains('active') ? "×" : "+";
});