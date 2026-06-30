const topInput = document.getElementById('top-text-input');
const bottomInput = document.getElementById('bottom-text-input');
const imageSelect = document.getElementById('image-select');
const colorInput = document.getElementById('color-input');
const sizeInput = document.getElementById('size-input');

const randomBtn = document.getElementById('random-btn');

// ----------------------------------------------------

const topDisplay = document.getElementById('top-text-display');
const bottomDisplay = document.getElementById('bottom-text-display');
const memeImage = document.getElementById('meme-image');

topInput.addEventListener('input', (event) => {
  topDisplay.innerText = event.target.value;
});

bottomInput.addEventListener('input', (event) => {
  bottomDisplay.innerText = event.target.value;
});

imageSelect.addEventListener('change', (event) => {
  memeImage.src = event.target.value;
});

colorInput.addEventListener('input', (event) => {
  const color = event.target.value;
  topDisplay.style.color = color;
  bottomDisplay.style.color = color;
});

sizeInput.addEventListener('input', (event) => {
  const size = event.target.value + 'px';
  topDisplay.style.fontSize = size;
  bottomDisplay.style.fontSize = size;
});

randomBtn.addEventListener('click', () => {
  const phrases = [
    'Когда код заработал',
    'Это JS, детка',
    'Баг? Нет, фича',
    'Я у мамы программист',
  ];
  const randomText = phrases[Math.floor(Math.random() * phrases.length)];

  topInput.value = randomText;
  topDisplay.innerText = randomText;

  const options = imageSelect.options;
  const randomOption = Math.floor(Math.random() * options.length);
  imageSelect.selectedIndex = randomOption;
  memeImage.src = imageSelect.value;
});