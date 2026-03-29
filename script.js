let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
let chartMode = "full";
let liveData = [];
let drawArea = document.querySelector(".draw-area");
let timeStat = document.getElementById("timeStat");
let startTime = 0;
let slider = document.getElementById("iterSlider");
let angleSlider = document.getElementById("angleSlider");
let speedSlider = document.getElementById("speedSlider");
let modeSelect = document.getElementById("modeSelect");
let styleSelect = document.getElementById("styleSelect");
modeSelect.onchange = saveSettings;
styleSelect.onchange = saveSettings;
let label = document.getElementById("iterValue");
let angleLabel = document.getElementById("angleValue");
let speedLabel = document.getElementById("speedValue");
let endpoints = [];
let branchCount = 0;
let totalEnds = 0;
let endpointsStatic = [];
let spiralPoints = 0;
let growthData = [];
let branchLabelText = document.getElementById("branchLabelText");
let branchLabel = document.getElementById("branchCount");
let endLabel = document.getElementById("endCount");
let iterStat = document.getElementById("iterStat");
canvas.width = drawArea.clientWidth;
canvas.height = drawArea.clientHeight;
let chartCanvas = document.getElementById("chartCanvas");
let chartCtx = chartCanvas.getContext("2d");
chartCanvas.width = chartCanvas.clientWidth;
chartCanvas.height = chartCanvas.clientHeight;

chartCanvas.width = 300;
chartCanvas.height = 200;

// PARAMETRY
let instructions = "";
let index = 0;
let running = false;

let x, y, angle, stack;
let t = 0;

let music = document.getElementById("music");
let isPlaying = false;

function toggleMusic() {

  if (!music) return;

  if (!isPlaying) {
    music.play();
    isPlaying = true;
  } else {
    music.pause();
    isPlaying = false;
  }

}

function countEndsSimple(instructions) {
  return (instructions.match(/F/g) || []).length;
}

function countBranches(instructions) {
  return (instructions.match(/\[/g) || []).length;
}

function countEnds(instructions) {
  return (instructions.match(/\]/g) || []).length;
}

// 🌿 L-SYSTEM
function generateLSystem(iter) {
  let axiom = "F";
  let rules = { "F": "FF+[+F-F-F]-[-F+F+F]" };

  let current = axiom;

  for (let i = 0; i < iter; i++) {
    let next = "";
    for (let c of current) next += rules[c] || c;
    current = next;
  }

  return current;
}

function generateBush(iter) {
  let axiom = "F";
  let rules = {
    "F": "F[+F]F[-F]F"
  };

  let current = axiom;

  for (let i = 0; i < iter; i++) {
    let next = "";
    for (let c of current) next += rules[c] || c;
    current = next;
  }

  return current;
}

function setup() {
branchCount = 0;
endpointsStatic = [];
  endpoints = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath(); 

  let iter = parseInt(slider.value);

if (modeSelect.value === "plant") {
  instructions = generateLSystem(iter);
}
else if (modeSelect.value === "bush") {
  instructions = generateBush(iter);
}
else {
  t = 0;
  return;
}

// wspólne
index = 0;
x = canvas.width / 2;
y = canvas.height - 20;
angle = Math.PI / 2;
stack = [];
}
// GWIAZDKI
for (let i = 0; i < 120; i++) {
  let star = document.createElement("div");
  star.className = "star";

  let size = Math.random() * 8 + 3;
  star.style.width = size + "px";
  star.style.height = size + "px";

  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";

  star.style.animationDuration =
    (Math.random() * 3 + 3) + "s, " +
    (Math.random() * 6 + 4) + "s";

  document.querySelector(".stars-bg").appendChild(star);
}

function drawFlower(x, y) {

  let petals = 5;
  let radius = 4;

  for (let i = 0; i < petals; i++) {
    let angle = (i / petals) * Math.PI * 2;

    let px = x + Math.cos(angle) * radius;
    let py = y + Math.sin(angle) * radius;

    ctx.beginPath();
    ctx.arc(px, py, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#f469b5"; 
    ctx.fill();
  }

  // środek kwiatka
  ctx.beginPath();
  ctx.arc(x, y, 1.5, 0, Math.PI * 2);
  ctx.fillStyle = "#ffe374"; 
  ctx.fill();
}

function loop() {

  branchLabelText.innerText = "🌿 Gałęzie:";

  if (!running) return;

  let speed = parseInt(speedSlider.value);
  let angleDeg = parseInt(angleSlider.value);
  let angleStep = angleDeg * Math.PI / 180;
  let time = ((Date.now() - startTime) / 1000).toFixed(1);
timeStat.innerText = time;

  // 🌿 DRZEWO
 if (modeSelect.value === "plant" || modeSelect.value === "bush") {
  branchLabelText.innerText = "🌿 Gałęzie:";

    // 🌿 styl drzewa
    ctx.lineWidth = 1;
    ctx.shadowColor = "#8fffb84d";
    ctx.shadowBlur = 2;

    for (let s = 0; s < speed; s++) {

    if (index >= instructions.length) {

  running = false;

  let iter = parseInt(slider.value);

  let flowerCount = 0;

//  krzak, kwiaty od 4 iteracji
if (modeSelect.value === "bush") {

  if (iter >= 4) {
    flowerCount = 5; 
  }

} 

else {

  if (iter === 1) flowerCount = 1;
  else if (iter === 2) flowerCount = 3;
  else flowerCount = 7;
}

  branchLabel.innerText = branchCount;
endLabel.innerText = endpointsStatic.length;
endLabel.innerText = totalEnds;
  iterStat.innerText = slider.value;

  for (let i = 0; i < flowerCount && endpoints.length > 0; i++) {
    let rand = Math.floor(Math.random() * endpoints.length);
    let p = endpoints.splice(rand, 1)[0];
    drawFlower(p.x, p.y);
  }
  if (chartMode === "live") {
  liveData.push(branchCount); 
  drawChart();
}

  return;
}
      let char = instructions[index];

      if (char === "F") {
       
    
        let style = styleSelect ? styleSelect.value : "natural";
        let light = 30 + (1 - y / canvas.height) * 40;

if (style === "natural") {
  ctx.strokeStyle = `hsl(120, 70%, ${light}%)`;
}

else if (style === "pastel") {
  ctx.strokeStyle = `hsl(140, 50%, ${light + 20}%)`;
}

else if (style === "neon") {
  ctx.strokeStyle = `hsl(140, 100%, 70%)`;
  ctx.shadowColor = "#4ade803c";
  ctx.shadowBlur = 1;
}

        let iter = parseInt(slider.value);

let length;

if (modeSelect.value === "plant") {
  length = 7 - iter * 0.7;
}

else if (modeSelect.value === "bush") {

  if (iter <= 2) {
    length = 6;
  }
  else if (iter <= 4) {
    length = 3.5;
  }
  else if (iter === 5) {
    length = 2.2; // 
  }
  else if (iter === 6) {
    length = 0.9; // 
  }
}
let x2 = x + length * Math.cos(angle);
let y2 = y - length * Math.sin(angle);

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        x = x2;
        y = y2;

       
        if (instructions[index + 1] !== "F") {
          endpoints.push({ x, y });
endpointsStatic.push({ x, y });
        }
      }

      else if (char === "+") angle += angleStep;
      else if (char === "-") angle -= angleStep;
      else if (char === "[") stack.push({x, y, angle});
      else if (char === "]") {
        let st = stack.pop();
        x = st.x;
        y = st.y;
        angle = st.angle;
      }

      index++;
    }
  }

  //  SPIRALA
else if (modeSelect.value === "spiral") {
    branchLabelText.innerText = "🌀 Punkty:";
  endLabel.innerText = "-";
let iter = parseInt(slider.value);
let maxT = 30 + iter * 30;

let style = styleSelect.value;

for (let s = 0; s < speed; s++) {

  if (t > maxT) {
    running = false;
    return;
  }

  let angle = t * (0.05 + angleDeg * 0.002);
  let radius = t * 1;

  let x1 = canvas.width / 2 + (t - 1) * 1.5 * Math.cos((t - 1) * 0.1);
  let y1 = canvas.height / 2 + (t - 1) * 1.5 * Math.sin((t - 1) * 0.1);

  let x2 = canvas.width / 2 + radius * Math.cos(angle);
  let y2 = canvas.height / 2 + radius * Math.sin(angle);

  if (style === "natural") {
    ctx.strokeStyle = "#4ade80";
    ctx.shadowBlur = 0;
  }

  else if (style === "pastel") {
    let hue = (t * 1.5) % 360;
    ctx.strokeStyle = `hsl(${hue}, 60%, 75%)`;
    ctx.shadowColor = `hsl(${hue}, 60%, 75%)`;
    ctx.shadowBlur = 6;
  }

  else if (style === "neon") {
    let hue = (t * 4) % 360;
    ctx.strokeStyle = `hsl(${hue}, 100%, 60%)`;
    ctx.shadowColor = `hsl(${hue}, 100%, 60%)`;
    ctx.shadowBlur = 15;
  }

if (t === 0) {
  ctx.beginPath();
  ctx.moveTo(x2, y2);
} else {
  ctx.lineTo(x2, y2);
}
  ctx.stroke();

  t++;
}
}
  requestAnimationFrame(loop);
}


function start() {
  growthData = [];
  liveData = [];

let iter = parseInt(slider.value);

for (let i = 1; i <= iter; i++) {
  let instr = generateLSystem(i);
  growthData.push(countBranches(instr));
}
modeSelect.onchange = () => {
  saveSettings();
  drawChart();
};

  setup();

  branchCount = countBranches(instructions);
 totalEnds = countEndsSimple(instructions);
totalEnds = countEnds(instructions);

branchLabel.innerText = branchCount;
  endLabel.innerText = totalEnds;
  iterStat.innerText = slider.value;
  
  running = true;
  startTime = Date.now();
let instr = generateLSystem(iter);

growthData.push(countBranches(instr));

drawChart();
 loop();


}

// ⏸ PAUSE
function pause() {
  running = false;
}

// 🔄 RESET
function reset() {
  running = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

slider.oninput = () => {
  label.innerText = slider.value;
  saveSettings();
};

angleSlider.oninput = () => {
  angleLabel.innerText = angleSlider.value;
  saveSettings();
};

speedSlider.oninput = () => {
  speedLabel.innerText = speedSlider.value;
  saveSettings();
};
function saveSettings() {
  localStorage.setItem("iter", slider.value);
  localStorage.setItem("angle", angleSlider.value);
  localStorage.setItem("speed", speedSlider.value);
  localStorage.setItem("mode", modeSelect.value);
  localStorage.setItem("style", styleSelect.value);
}
function loadSettings() {

  if (localStorage.getItem("iter")) {
    slider.value = localStorage.getItem("iter");
    label.innerText = slider.value;
  }

  if (localStorage.getItem("angle")) {
    angleSlider.value = localStorage.getItem("angle");
    angleLabel.innerText = angleSlider.value;
  }

  if (localStorage.getItem("speed")) {
    speedSlider.value = localStorage.getItem("speed");
    speedLabel.innerText = speedSlider.value;
  }

  if (localStorage.getItem("mode")) {
    modeSelect.value = localStorage.getItem("mode");
  }

  if (localStorage.getItem("style")) {
    styleSelect.value = localStorage.getItem("style");
  }
}
loadSettings();
let descText = document.getElementById("descText");


modeSelect.onchange = () => {
  saveSettings();
  updateDescription();
};
updateDescription();

function autoGrow() {

  let i = 1;

  function nextStep() {

    if (i > 6) return;

    // ustaw iterację
    slider.value = i;
    label.innerText = i;

    start();

    i++;

    let check = setInterval(() => {
      if (!running) {
        clearInterval(check);
        setTimeout(nextStep, 500);
      }
    }, 100);
  }

  nextStep();
}
let infoToggle = document.getElementById("infoToggle");
let infoPanel = document.getElementById("infoPanel");
let infoText = document.getElementById("infoText");

infoToggle.onclick = () => {

  infoPanel.classList.toggle("active");

  if (modeSelect.value === "plant") {
    infoText.innerText =
      "L-system generuje roślinę na podstawie reguł przekształceń symboli.";
  } else {
    infoText.innerText =
      "Spirala jest generowana matematycznie na podstawie parametru t.";
  }
};

infoToggle.onclick = () => {
  console.log("klik działa");
  infoPanel.classList.toggle("active");
};
document.addEventListener("DOMContentLoaded", function () {

  let infoToggle = document.getElementById("infoToggle");
  let infoPanel = document.getElementById("infoPanel");
  let infoText = document.getElementById("infoText");

  infoToggle.onclick = () => {

    console.log("klik działa");

    infoPanel.classList.toggle("active");

    if (modeSelect.value === "plant") {
      infoText.innerText =
        "L-system generuje roślinę na podstawie reguł przekształceń symboli.";
    } else {
      infoText.innerText =
        "Spirala jest generowana matematycznie na podstawie parametru t.";
    }
  };

});

function toggleInfo() {
  let panel = document.getElementById("infoPanel");
  let text = document.getElementById("infoText");

  if (modeSelect.value === "plant") {
  text.innerText =
    "🌿 L-system (drzewo)\n\n" +
    "Roślina generowana jest na podstawie reguł przekształceń symboli.\n" +
    "Każda iteracja zwiększa złożoność struktury.\n\n" +
    "Parametry:\n" +
    "• Iteracje – poziom złożoności\n" +
    "• Kąt – rozchylenie gałęzi\n" +
    "• Szybkość – tempo rysowania";
}

else if (modeSelect.value === "bush") {
  text.innerText =
    "🌱 L-system (krzak)\n\n" +
    "Krzak jest generowany przy użyciu zmodyfikowanego L-systemu,\n" +
    "który tworzy więcej rozgałęzień niż klasyczne drzewo.\n\n" +
    "Struktura jest bardziej gęsta i przypomina naturalny krzew.\n\n" +
    "Parametry:\n" +
    "• Iteracje – zagęszczenie rośliny\n" +
    "• Kąt – kierunek wzrostu gałęzi\n" +
    "• Szybkość – tempo rysowania";
}

else {
  text.innerText =
    "🌀 Spirala\n\n" +
    "Spirala jest krzywą parametryczną generowaną na podstawie czasu (t).\n\n" +
    "Promień rośnie wraz z czasem, co tworzy spiralny kształt.\n\n" +
    "Parametry:\n" +
    "• Iteracje – długość spirali\n" +
    "• Kąt – skręt spirali\n" +
    "• Szybkość – tempo rysowania";
}

  panel.style.display = (panel.style.display === "block") ? "none" : "block";
}

function generateFlower(iter) {
  let axiom = "F";
  let rules = {
    "F": "F+F--F+F"
  };

  let current = axiom;

  for (let i = 0; i < iter; i++) {
    let next = "";
    for (let c of current) next += rules[c] || c;
    current = next;
  }

  return current;
}
function drawChart() {
  chartCtx.clearRect(0, 0, chartCanvas.width, chartCanvas.height);

  let data = [];

  if (chartMode === "full") {
  }
  else if (chartMode === "live") {
    data = liveData;
  }

  let mode = modeSelect.value;

  // dane
  for (let i = 1; i <= 6; i++) {

    if (mode === "plant") {
      let instr = generateLSystem(i);
      data.push(countBranches(instr));
    }
    else if (mode === "bush") {
      let instr = generateBush(i);
      data.push(countBranches(instr));
    }
    else if (mode === "spiral") {
      let maxT = 30 + i * 30;
      data.push(maxT);
    }
  }
  let max = Math.max(...data);

  let padding = 60;
  let chartHeight = chartCanvas.height - padding * 2;
  let chartWidth = chartCanvas.width - padding * 2;

  // SIATKA
  chartCtx.strokeStyle = "#f3f3f3";
  chartCtx.lineWidth = 1;

  for (let i = 0; i <= 5; i++) {
    let y = padding + (i / 5) * chartHeight;

    chartCtx.beginPath();
    chartCtx.moveTo(padding, y);
    chartCtx.lineTo(chartCanvas.width - padding, y);
    chartCtx.stroke();
  }

  // SKALA Y
  chartCtx.fillStyle = "#666";
  chartCtx.font = "11px Quicksand";

  for (let i = 0; i <= 5; i++) {
    let value = Math.round(max - (i / 5) * max);
    let y = padding + (i / 5) * chartHeight;

    chartCtx.fillText(value, 15, y + 4);
  }

  //GRADIENT
  let gradient = chartCtx.createLinearGradient(0, 0, 0, chartCanvas.height);
  gradient.addColorStop(0, "#fbc2eb");
  gradient.addColorStop(1, "#a6c1ee");

  //SŁUPKI
  let gap = chartWidth / data.length;
  let barWidth = 30;

  chartCtx.textAlign = "center";

  for (let i = 0; i < data.length; i++) {

    let x = padding + i * gap + 10;
    let h = (data[i] / max) * chartHeight;

    let y = chartCanvas.height - padding - h;

    chartCtx.fillStyle = gradient;
    chartCtx.fillRect(x, y, barWidth, h);

    // liczby nad słupkiem
    chartCtx.fillStyle = "#444";
    chartCtx.font = "11px Quicksand";
    chartCtx.fillText(data[i], x + barWidth / 2, y - 5);

    // iteracje (na dole)
    chartCtx.fillText(i + 1, x + barWidth / 2, chartCanvas.height - padding + 20);
  }

  //PODPIS
  chartCtx.fillStyle = "#333";
  chartCtx.font = "13px Quicksand";
  chartCtx.fillText("Iteracje", chartCanvas.width / 2, chartCanvas.height - 10);

}

function setChartMode(mode) {
chartMode = mode;
drawChart();
}