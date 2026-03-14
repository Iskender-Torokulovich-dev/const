const messages = [
    "Отказ не принимается?",
    "Эркекчелеби??",
    "Может решениянды бир ойлонуп корбойсунбу🙃?",
    "Ваааййййй",
    "Коооооеееее",
    "КОООЙЙЙ ДЭЭЭЭЙМ🙂",
    "трик до конца жок деп туруп алдынго🥲😂",
    "Болду эми кеч!!!",
    "Болду кеееч болуп калдыы",
    "До конца жок девеле туруп алдынго"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}