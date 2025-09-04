// Toggle sections open/close
document.querySelectorAll('.section-header').forEach(header => {
  header.addEventListener('click', () => {
    const content = header.nextElementSibling;
    content.style.display = content.style.display === 'block' ? 'none' : 'block';
  });
});

// Percentage Calculation
function calculatePercentage() {
  let value = parseFloat(document.getElementById('value').value);
  let total = parseFloat(document.getElementById('total').value);
  if (isNaN(value) || isNaN(total) || total === 0) {
    document.getElementById('percentageAnswer').innerText = "Enter valid inputs!";
    return;
  }
  let result = (value / total) * 100;
  document.getElementById('percentageAnswer').innerText = "Answer: " + result.toFixed(2) + "%";
}

// Profit & Loss Calculation
function calculateProfitLoss() {
  let cp = parseFloat(document.getElementById('cp').value);
  let sp = parseFloat(document.getElementById('sp').value);
  if (isNaN(cp) || isNaN(sp) || cp === 0) {
    document.getElementById('profitLossAnswer').innerText = "Enter valid inputs!";
    return;
  }

  if (sp > cp) {
    let profit = sp - cp;
    let percent = (profit / cp) * 100;
    document.getElementById('profitLossAnswer').innerText =
      `Profit = ${profit}, Profit % = ${percent.toFixed(2)}%`;
  } else if (sp < cp) {
    let loss = cp - sp;
    let percent = (loss / cp) * 100;
    document.getElementById('profitLossAnswer').innerText =
      `Loss = ${loss}, Loss % = ${percent.toFixed(2)}%`;
  } else {
    document.getElementById('profitLossAnswer').innerText = "No Profit, No Loss";
  }
}

// Simple Interest Calculation
function calculateSI() {
  let p = parseFloat(document.getElementById('p').value);
  let r = parseFloat(document.getElementById('r').value);
  let t = parseFloat(document.getElementById('t').value);
  if (isNaN(p) || isNaN(r) || isNaN(t)) {
    document.getElementById('siAnswer').innerText = "Enter valid inputs!";
    return;
  }
  let si = (p * r * t) / 100;
  document.getElementById('siAnswer').innerText = `Simple Interest = ${si.toFixed(2)}`;
}
// What is X% of Y
function calculatePercentOf() {
  let percentX = parseFloat(document.getElementById('percentX').value);
  let ofY = parseFloat(document.getElementById('ofY').value);

  if (isNaN(percentX) || isNaN(ofY)) {
    document.getElementById('percentOfAnswer').innerText = "Enter valid inputs!";
    return;
  }

  let result = (percentX / 100) * ofY;
  document.getElementById('percentOfAnswer').innerText =
    `${percentX}% of ${ofY} = ${result.toFixed(2)}`;
}
// X is what % of Y?
function calculateWhatPercent() {
  let partX = parseFloat(document.getElementById('partX').value);
  let wholeY = parseFloat(document.getElementById('wholeY').value);

  if (isNaN(partX) || isNaN(wholeY) || wholeY === 0) {
    document.getElementById('whatPercentAnswer').innerText = "Enter valid inputs!";
    return;
  }

  let result = (partX / wholeY) * 100;
  let displayResult = (result % 1 === 0) ? result : result.toFixed(2);

  document.getElementById('whatPercentAnswer').innerText =
    `${partX} is ${displayResult}% of ${wholeY}`;
}
function toggleSDTFields() {
  const type = document.getElementById("sdt-type").value;

  document.getElementById("speed-inputs").style.display = (type === "speed") ? "block" : "none";
  document.getElementById("distance-inputs").style.display = (type === "distance") ? "block" : "none";
  document.getElementById("time-inputs").style.display = (type === "time") ? "block" : "none";
}

function calculateSDT() {
  const type = document.getElementById("sdt-type").value;
  let result = "";

  if (type === "speed") {
    const d = parseFloat(document.getElementById("distance").value);
    const t = parseFloat(document.getElementById("time").value);
    if (d && t) result = `Speed = ${ (d / t).toFixed(2) } km/hr`;
    else result = "Please enter valid values!";
  }

  if (type === "distance") {
    const s = parseFloat(document.getElementById("speed").value);
    const t = parseFloat(document.getElementById("time2").value);
    if (s && t) result = `Distance = ${ (s * t).toFixed(2) } km`;
    else result = "Please enter valid values!";
  }

  if (type === "time") {
    const d = parseFloat(document.getElementById("distance2").value);
    const s = parseFloat(document.getElementById("speed2").value);
    if (d && s) result = `Time = ${ (d / s).toFixed(2) } hours`;
    else result = "Please enter valid values!";
  }

  document.getElementById("sdt-result").innerText = result;
}
function toggleBoatsFields() {
  const type = document.getElementById("boats-type").value;

  document.getElementById("down-inputs").style.display = (type === "down") ? "block" : "none";
  document.getElementById("up-inputs").style.display = (type === "up") ? "block" : "none";
  document.getElementById("boat-inputs").style.display = (type === "boat") ? "block" : "none";
  document.getElementById("stream-inputs").style.display = (type === "stream") ? "block" : "none";
}

function calculateBoats() {
  const type = document.getElementById("boats-type").value;
  let result = "";

  if (type === "down") {
    const b = parseFloat(document.getElementById("boatSpeed1").value);
    const s = parseFloat(document.getElementById("streamSpeed1").value);
    if (b && s) result = `Downstream Speed = ${(b + s).toFixed(2)} km/hr`;
    else result = "Please enter valid values!";
  }

  if (type === "up") {
    const b = parseFloat(document.getElementById("boatSpeed2").value);
    const s = parseFloat(document.getElementById("streamSpeed2").value);
    if (b && s) result = `Upstream Speed = ${(b - s).toFixed(2)} km/hr`;
    else result = "Please enter valid values!";
  }

  if (type === "boat") {
    const d = parseFloat(document.getElementById("downSpeed1").value);
    const u = parseFloat(document.getElementById("upSpeed1").value);
    if (d && u) result = `Boat Speed = ${((d + u) / 2).toFixed(2)} km/hr`;
    else result = "Please enter valid values!";
  }

  if (type === "stream") {
    const d = parseFloat(document.getElementById("downSpeed2").value);
    const u = parseFloat(document.getElementById("upSpeed2").value);
    if (d && u) result = `Stream Speed = ${((d - u) / 2).toFixed(2)} km/hr`;
    else result = "Please enter valid values!";
  }

  document.getElementById("boats-result").innerText = result;
}
