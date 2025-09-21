let finalRating = null;
let selectedButton = null;
let isSelected = false;

function chosenRating(ratingButton) {
    if (isSelected && selectedButton) {
        selectedButton.style.backgroundColor = '#262E38';
        selectedButton.querySelector('.rating').style.color = '#969FAD';
    }

    ratingButton.style.backgroundColor = 'white';
    ratingButton.querySelector('.rating').style.color = '#262E38';

    selectedButton = ratingButton;
    finalRating = parseInt(ratingButton.id);
    isSelected = true;
    localStorage.setItem('userRating', finalRating);
}

document.querySelectorAll('.ratingButton').forEach((button) => {
    button.addEventListener('click', () => chosenRating(button));
});

if (document.querySelector('.submitButton') != null) {
    document.querySelector('.submitButton').addEventListener('click', () => {
        if (finalRating == null) {
            alert('Please select a rating before submitting.');
        } else {
            location.href = 'thankYou.html';
        }
    });
}

let result = document.getElementById('result');

result.textContent = `You selected ${localStorage.getItem(
    'userRating'
)} out of 5.`;
