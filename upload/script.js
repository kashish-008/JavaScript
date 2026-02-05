let btn = document.querySelector("#btn");
let file = document.querySelector("#file");

btn.addEventListener("click",  function(){
    file.click();
});

file.addEventListener("change", function(dets){
    const abc = dets.target.files[0];
    if (abc){
        btn.textContent = abc.name;
    }
    else{
        btn.textContent = "Re-upload !";
        btn.style.color = "black"
    }
});