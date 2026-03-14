let messageIndex = 0;
const messages = [
    "Отказ не принимается",
    "Эркекчелеби??",
    "Может решениянды бир ойлонуп корбойсунбу🙃?",
    "Ваааййййй",
    "Коооооеееее",
    "КОООЙЙЙ ДЭЭЭЭЙМ🙂",
    "Трик до конца жок деп туруп алдынго🥲😂",
    "Болду эми кеч!!!",
    "Болду кеееч болуп калдыы",
    "До конца жок девеле туруп алдынго"
];

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    
    // Меняем текст кнопки "Жок"
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    
    // Увеличиваем кнопку "Ооба"
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 2}px`;
}

function handleYesClick() {
    // Проверяем, загрузилась ли библиотека конфетти
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            zIndex: 9999 // Делаем конфетти ПОВЕРХ всего, но не мешающим кликам
        });
    }

    // Переходим на страницу через 1.2 секунды
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 1100);
}