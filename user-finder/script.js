let users = [
  {
    name: "Spider-Man",
    pic: "https://i.pinimg.com/1200x/0c/6f/e8/0c6fe80e89b3810f669c88940ad9e5a1.jpg",
    bio: "Friendly neighborhood hero balancing teenage life, responsibility, sacrifice, and power.",
  },
  {
    name: "Bat-Man",
    pic: "https://i.pinimg.com/1200x/7d/dd/f8/7dddf842bf15f1c3722229943f466063.jpg",
    bio: "Dark knight using intelligence, fear, and discipline to protect Gotham.",
  },
  {
    name: "Dead-Pool",
    pic: "https://i.pinimg.com/1200x/89/e2/fc/89e2fc1be17c856183c0bd39c4e0073e.jpg",
    bio: "Unstable mercenary with dark humor, healing powers, and broken morality.",
  },
  {
    name: "Iron-Man",
    pic: "https://i.pinimg.com/736x/42/dc/89/42dc89571f7adda084c4f0a906828df8.jpg",
    bio: "Genius billionaire builds armored suits, saves world with technology.",
  },
  {
    name: "Hulk",
    pic: "https://i.pinimg.com/736x/28/9d/12/289d1220efe4edc04dd023cbc978c595.jpg",
    bio: "Scientist transforms into unstoppable green monster fueled by rage.",
  },
  
  {
    name: "Captain-America",
    pic: "https://i.pinimg.com/736x/5a/eb/d4/5aebd4281827d116b43900ba937d3fd7.jpg",
    bio: "Super soldier representing honor, leadership, sacrifice, and true patriotism.",
  },
  {
    name: "Loki-God of Stories",
    pic: "https://i.pinimg.com/736x/a9/7d/0b/a97d0b0077263f8c3e9e82032fa17ef7.jpg",
    bio: "Trickster turned storyteller shaping realities through lies, fate, redemption.",
  },
  {
    name: "Thor-God of Thunder",
    pic: "https://i.pinimg.com/1200x/f7/c8/55/f7c8558ab9d8444c07ec6c28045556d5.jpg",
    bio: "Asgardian warrior wielding lightning, honor, strength, and royal destiny.",
  },
  {
    name: "Dr.Strange",
    pic: "https://i.pinimg.com/736x/d2/79/17/d2791706cffd4d9670e118120388de7a.jpg",
    bio: "Master sorcerer protecting reality using time, magic, knowledge, sacrifice.",
  },
];

function showUsers(arr) {
  arr.forEach(function (user) {
    // Create outer card div
    const card = document.createElement("div");
    card.classList.add("card");

    // Create image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // Create blurred-layer div
    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content div
    const content = document.createElement("div");
    content.classList.add("content");

    // Create h3 and paragraph
    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    // Append heading and paragraph to content
    content.appendChild(heading);
    content.appendChild(para);

    // Append all to card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Finally, append card to the body or any container
    document.querySelector(".cards").appendChild(card);
  });
}

showUsers(users);

let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {
  let searchValue = inp.value.toLowerCase();

  let newUsers = users.filter((user) => {
    return user.name.toLowerCase().startsWith(searchValue);
  });

  document.querySelector(".cards").innerHTML = "";
  showUsers(newUsers);
});
