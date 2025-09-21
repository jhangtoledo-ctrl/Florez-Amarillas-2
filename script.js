
                                const container = document.getElementById('flowerContainer');

function createFlower() {
    const flowerWrapper = document.createElement('div');
    flowerWrapper.classList.add('flower-wrapper');

    const flower = document.createElement('div');
    flower.classList.add('flower');

    flowerWrapper.appendChild(flower);
    flowerWrapper.style.left = Math.random() * 95 + 'vw';
    flowerWrapper.style.animationDuration = (Math.random() * 8 + 7) + 's';
    flower.style.animationDuration = (Math.random() * 2 + 3) + 's';

    const size = Math.random() * 30 + 10;
    flower.style.width = size + 'px';
    flower.style.height = size + 'px';
    flower.style.filter = `blur(${Math.random() * 2}px)`;
    flower.style.opacity = Math.random() * 0.5 + 0.5;

    container.appendChild(flowerWrapper);

    setTimeout(() => {
        flowerWrapper.remove();
    }, parseFloat(flowerWrapper.style.animationDuration) * 1000 + 500);
}

setInterval(createFlower, 250);

const messageElement = document.querySelector('.message-text');

const poemLines = [
    "DANNY",
    "Eres el sol, brillas con luz propia",
    "Un ser extraordinario que ilumina todo a su alrededor.",
    "Feliz día de las flores amarillas",
    "Que este día te recuerde lo especial que eres",
    "Con los pies en la tierra y el corazón en las estrellas",
    "Porque personas como tú hacen que la vida se vea más bonita....."
];

let currentLineIndex = 0;

const displayTime = 3000;
const fadeTime = 1500;

function showNextLine() {

    messageElement.classList.remove('fade-in');
    messageElement.classList.add('fade-out');

    setTimeout(() => {

        currentLineIndex = (currentLineIndex + 1) % poemLines.length;

        messageElement.textContent = poemLines[currentLineIndex];

        messageElement.classList.remove('fade-out');
        messageElement.classList.add('fade-in');
    }, fadeTime);
}

setTimeout(() => {
    messageElement.textContent = poemLines[currentLineIndex];
    messageElement.classList.add('fade-in');
}, 1000);

setInterval(showNextLine, displayTime + fadeTime);
                            