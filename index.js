const pokeContainer = document.getElementById("pokemon-container");

// fetch("https://pokeapi.co/api/v2/pokemon/")
//   .then((response) => response.json())
//   .then((data) => {
//     console.log(data);
//     const newDiv = document.createElement("div");
//     const pokeName = document.createElement("h3");
//     pokeName.textContent = data.name;

//     const pokeIMG = document.createElement("img");
//     pokeIMG.src = data.sprites.front_default;
//     pokeContainer.appendChild(pokeName);
//     pokeContainer.appendChild(pokeIMG);
//   });

const fetchBtn = document.getElementById("findPoke");
//const removeBtn = document.getElementById("removeBtn");

fetchBtn.addEventListener("click", () => {
  const inputPoke = document.getElementById("pokemon");

  const pokemoName = inputPoke.value;
  console.log(pokemoName);

  fetch(`https://pokeapi.co/api/v2/pokemon/${inputPoke.value}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      const newDiv = document.createElement("div");
      const pokeName = document.createElement("h3");
      const pokeIMG = document.createElement("img");

      pokeName.textContent = data.name;
      pokeIMG.src = data.sprites.front_default;

      newDiv.appendChild(pokeName);
      newDiv.appendChild(pokeIMG);
      pokeContainer.appendChild(newDiv);

      const removebtn = document.getElementById("removePoke");

      removebtn.addEventListener("click", () => {
        newDiv.removeChild(pokeIMG);
        newDiv.removeChild(pokeName);
      });
    });
});

// const removebtn = document.getElementById("removePoke");

// removebtn.addEventListener("click", () => {
//   newDiv.removeChild(pokeIMG);
// });
