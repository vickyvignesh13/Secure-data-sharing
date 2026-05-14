function openDemo() {
  alert("Secure Cloud Sharing Demo Started!");
}

function encryptFile() {

  const fileName = document.getElementById("fileName").value;
  const output = document.getElementById("output");

  if(fileName === "") {
    output.innerHTML = "⚠️ Please enter file name";
    output.style.color = "#f87171";
    return;
  }

  output.style.color = "#4ade80";

  output.innerHTML = `
    ✅ File <strong>${fileName}</strong> encrypted successfully<br><br>
    🔐 Smart contract verified access<br>
    ⛓️ Blockchain transaction completed
  `;
}