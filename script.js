

const button = document.getElementById("bigButton");
const response = document.getElementById("response");

button.addEventListener('click', () => {
    button.style.display = 'none';
    response.style.display = 'block';
});

