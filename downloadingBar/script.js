// let count = 0;
// let progress = document.querySelector(".progress-bar");
// let percentText = document.querySelector("#percentageText");

// setInterval(function(){
//     if (count <= 99){
//         count++;
//         progress.style.width = `${count}%`;
//         percentageText.textContent = `${count}%`;
//     }
// },5000/100);

let count = 0;
let progress = document.querySelector(".progress-bar");
let percentText = document.querySelector("#percentageText");
let button = document.querySelector("#startBtn");

let intervalId = null;

button.addEventListener("click", function () {

  // prevent multiple clicks starting multiple intervals
  if (intervalId !== null) return;

  intervalId = setInterval(function () {

    if (count <= 99) {
      count++;
      progress.style.width = `${count}%`;
      percentText.textContent = `${count}%`;
    } else {
      clearInterval(intervalId);
      intervalId = null;
      button.textContent = "Completed";
      button.disabled = true;
    }

  }, 5000 / 100);

});
