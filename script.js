const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ@$%&*#";
const fontSize = 16;

let columns;
let drops = [];

function init() {
  columns = Math.floor(canvas.width / fontSize);
  drops = [];

  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * canvas.height / fontSize;
  }
}

init();

function draw() {
  ctx.fillStyle = "rgba(1, 16, 2, 0.13)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#07480c";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(draw, 30 + Math.random() * 20);



// GAME SYSTEM

let current = 0;

const screens = [
  "startScreen",
  "challenge1",
  "challenge2",
  "challenge3",
  "challenge4",
  "challenge5",
  "challenge6",
  "challenge7",
  "challenge8",
  "challenge9",
  "victoryScreen"
];

function showScreen(id) {
  screens.forEach(s => {
  const el = document.getElementById(s);
if (el) el.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");
}


// START GAME
document.getElementById("startButton").onclick = function () {
  showScreen("challenge1");
};

// ---------- Developer Shortcuts ----------

document.addEventListener("keydown", function(event) {

    if(event.key === "1"){
        showScreen("challenge1");
    }

    if(event.key === "2"){
        showScreen("challenge2");
    }

    if(event.key === "3"){
        showScreen("challenge3");
    }

    if(event.key === "4"){
        showScreen("challenge4");
    }

    if(event.key === "5"){
        showScreen("challenge5");
    }
    if(event.key === "6"){
    showScreen("challenge6");
}
    if(event.key === "7"){
    showScreen("challenge7");
}
    if(event.key === "8"){
    showScreen("challenge8");
}
    if(event.key === "9"){
    showScreen("challenge9");
}
    if(event.key === "0"){
        showScreen("startScreen");
    }
if(event.key === "-"){
        showScreen("victoryScreen");
    }

});

document.getElementById("imageButton").onclick = function(){

    document.getElementById("imageStatus").innerHTML =
    "📷 Waiting for mobile phone...";

};
function correctEmail(){

    document.getElementById("emailStatus").innerHTML =
    "✅ Legitimate email detected.";

    setTimeout(function(){

        showScreen("challenge5");

    },1500);

}

function wrongEmail(element){

    document.getElementById("emailStatus").innerHTML =
    "❌ Phishing email detected.";

    element.classList.add("wrong");
}

document.getElementById("finalStart").onclick = function () {

  document.getElementById("finalStatus").innerText =
    "Beginning restoration...";

  setTimeout(() => {
    document.getElementById("voiceCheck").innerText =
      "🎤 Voice Authentication : ✅ Verified";
  }, 1200);

  setTimeout(() => {
    document.getElementById("poseCheck").innerText =
      "✋ Pose Authentication : ✅ Verified";
  }, 2400);

  setTimeout(() => {
    document.getElementById("deviceCheck").innerText =
      "📱 Device Authentication : ✅ Verified";
  }, 3600);

  // 🚨 FIX: go to next challenge instead of victory
  setTimeout(() => {
    showScreen("victoryScreen");

    setTimeout(() => {
        startVictoryAnimation();
    }, 300);

}, 5000);

};


typeBoot();

function correctPassword(el){
  document.getElementById("passwordStatus").innerText =
    "✅ Correct password selected.";

  el.classList.add("correct");

  setTimeout(() => {
    showScreen("challenge7");
  }, 1000);
}

function wrongUSB(el){
  document.getElementById("usbStatus").innerText = "❌ Malware detected.";
  el.classList.add("wrong");
}

function correctUSB(el){
  document.getElementById("usbStatus").innerText =
    "✅ Safe device confirmed.";

  el.classList.add("correct");

  setTimeout(() => {
    showScreen("challenge8");
  }, 1000);
}

function wrongWebsite(el){
  document.getElementById("webStatus").innerText = "❌ Phishing site detected.";
  el.classList.add("wrong");
}

function correctWebsite(el){
  document.getElementById("webStatus").innerText =
    "✅ Trusted domain.";

  el.classList.add("correct");

  setTimeout(() => {
    showScreen("challenge9");
  }, 1000);
}

function wrongFinal(el){
  document.getElementById("finalPuzzleStatus").innerText = "❌ System risk increased.";
  el.classList.add("wrong");
}

function correctFinal(el) {
  document.getElementById("finalPuzzleStatus").innerText =
    "✅ System restored path selected.";

  el.classList.add("correct");

  setTimeout(() => {
    showScreen("challenge6");
  }, 1000);
}

// ======================
// VICTORY ANIMATION
// ======================

function startVictoryAnimation() {

    const lines = [
        "> Removing malware...",
        "> Rebuilding firewall...",
        "> Restoring encrypted files...",
        "> Restarting operating system...",
        "> Security status: SECURE"
    ];

    const ids = ["line1", "line2", "line3", "line4", "line5"];

    lines.forEach((text, i) => {
        setTimeout(() => {
            document.getElementById(ids[i]).innerText = text;
        }, i * 800);
    });

    setTimeout(() => {
        document.getElementById("finalBanner").innerText =
`████████████████████████

MISSION COMPLETE
122
YOU ESCAPED

████████████████████████`;
    }, 4500);
}

const bootText = "> Initialising system...\n> Loading encryption modules...\n> Firewall active...";

let i = 0;

function typeBoot() {
  if (i < bootText.length) {
    document.getElementById("boot").innerText += bootText[i];
    i++;
    setTimeout(typeBoot, 40);
  }
}
// ================= AUDIO MODEL =================

const URL = "https://teachablemachine.withgoogle.com/models/1sv35DLYD/";

let recognizer;

async function createModel() {

    const checkpointURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    recognizer = speechCommands.create(
        "BROWSER_FFT",
        undefined,
        checkpointURL,
        metadataURL
    );

    await recognizer.ensureModelLoaded();

}

async function startVoiceScan(){

    document.getElementById("status").innerHTML =
    "🎤 Listening...";

    if(!recognizer){

        await createModel();

    }

    recognizer.listen(result => {

        const labels = recognizer.wordLabels();

        let highestScore = 0;
        let highestLabel = "";
for(let i = 0; i < labels.length; i++){

    if(result.scores[i] > highestScore){

        highestScore = result.scores[i];
        highestLabel = labels[i];

    }

}

console.log(highestLabel, highestScore);

        if(highestLabel === "Binary" && highestScore > 0.90){

            recognizer.stopListening();

            document.getElementById("status").innerHTML =
            "✅ ACCESS GRANTED";

            setTimeout(function(){

                showScreen("challenge2");

            },1500);

        }

    });

}


let recogniser;
 
