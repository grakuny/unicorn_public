const nameParts1 = ["Sparkle", "Glitter", "Rainbow", "Starlight", "Moon", "Sun", "Crystal", "Diamond", "Magic", "Dream"];
const nameParts2 = ["Mane", "Hoof", "Dancer", "Prancer", "Glimmer", "Shine", "Whisper", "Song", "Dust", "Flower"];

document.getElementById("generator-btn").addEventListener("click", () => {
    const part1 = nameParts1[Math.floor(Math.random() * nameParts1.length)];
    const part2 = nameParts2[Math.floor(Math.random() * nameParts2.length)];
    document.getElementById("unicorn-name").textContent = `${part1}${part2}`;
});
