const inputbox = document.querySelector('.inputbox')
const generate = document.querySelector('.generate')

generate.addEventListener('click', () => {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZz';
    const lowercase = 'abcdefghijklmnopqrstuvwxy';
    const number = '0123456789';
    const symbol = '!\"#$%&/=?\\<@';
    const allchars = number + lowercase + charset + symbol;
    length = 11;

    let randomText = '';
    for (let i = 0; i < 1; i++) {
        randomText += charset[ Math.floor(Math.random() * charset.length)];
        randomText += charset[ Math.floor(Math.random() * lowercase.length)];
        randomText += charset[ Math.floor(Math.random() * number.length)];
        randomText += charset[ Math.floor(Math.random() * symbol.length)];


        while (length > randomText.length) {
            randomText += allchars[Math.floor(Math.random() * allchars.length)];
        }
    }
    inputbox.innerHTML = randomText;

})
