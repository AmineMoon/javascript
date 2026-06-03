function dice_p() {

    const nbr = Number(document.getElementById("nb").value);
    const diceResult = document.getElementById("diceResult");
    const diceImage = document.getElementById("diceImages");

    const values = [];
    const images = [];

    for (let i = 0; i < nbr; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="dice/${value}.png">`);
    }

    diceResult.textContent = `Dice: ${values.join(', ')}`;
    diceImage.innerHTML = images.join('');
}