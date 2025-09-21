function switchOn() {
  document.getElementById("status").value = "Switch On";

  document.getElementById("cat").style.display = "inline-block";
  document.getElementById("eyes").style.display = "none";
  document.getElementById("bulbOn").style.display = "inline-block";
  document.getElementById("bulbOff").style.display = "none";

  document.getElementById("onBtn").style.backgroundColor = "green";
  document.getElementById("offBtn").style.backgroundColor = "red";
}

function switchOff() {
  document.getElementById("status").value = "Switch Off";

  document.getElementById("cat").style.display = "none";
  document.getElementById("eyes").style.display = "inline-block";
  document.getElementById("bulbOn").style.display = "none";
  document.getElementById("bulbOff").style.display = "inline-block";

  document.getElementById("onBtn").style.backgroundColor = "green";
  document.getElementById("offBtn").style.backgroundColor = "red";
}


