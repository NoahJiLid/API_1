const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");

button.addEventListener("click", searchCharacter);

async function searchCharacter() {
  const searchValue = input.value.toLowerCase();

  resultDiv.innerHTML = "";

  try {
    const response = await fetch("https://dattebayo-api.onrender.com/characters");
    const data = await response.json();

    const character = data.characters.find(char =>
      char.name.toLowerCase().includes(searchValue)
    );

    if (!character) {
      resultDiv.innerHTML = "<p>Fant ikke karakter</p>";
      return;
    }

    const card = document.createElement("div");
    card.classList.add("character-card");

    character.images.forEach(img => {
      const image = document.createElement("img");
      image.src = img;
      card.appendChild(image);
    });

    const name = document.createElement("h2");
    name.textContent = character.name;

    const birth = document.createElement("p");
    birth.textContent = "Birthdate: " + (character.personal?.birthdate || "Ukjent");

    const traits = document.createElement("p");
    traits.textContent = "Unique Traits: " + (character.personal?.classification || "Ukjent");

    card.appendChild(name);
    card.appendChild(birth);
    card.appendChild(traits);

    resultDiv.appendChild(card);

  } catch (error) {
    resultDiv.innerHTML = "<p>Noe gikk galt...</p>";
    console.error(error);
  }
}