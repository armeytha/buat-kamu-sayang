// ================= PASSWORD =================
const PASSWORD = "03082023";

function checkPassword(){
  const input = document.getElementById("password").value.toLowerCase().trim();

  if(input === PASSWORD){
    window.location.href="envelope.html";
  } else {
    new Audio("ding.mp3").play();
  }
}


// ================= ENVELOPE =================
function openEnvelope(){
  window.location.href="message.html";
}

function nextPage(){
  window.location.href="closing.html";
}


// ================= LOVE RAIN =================
function createLove(){
  const love = document.createElement("span");
  love.innerHTML="❤";
  love.style.left=Math.random()*100+"vw";
  love.style.animationDuration=(Math.random()*4+3)+"s";

  document.getElementById("love-rain").appendChild(love);

  setTimeout(()=>love.remove(),7000);
}

setInterval(createLove,180);


