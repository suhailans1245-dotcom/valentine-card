const BaseUrl = "http://192.168.1.37:8000/"
function generateCard() {
  const name = document.getElementById("name").value;

  if (name.trim() === "") {
    alert("Please enter your name");
    return;
  }

  fetch(`${BaseUrl}valentine`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: name })
  })
  .then(res => res.json())
  .then(data => {
    
    window.location.href = `card.html?name=${name}`;
  })
  .catch(err => {
    alert("Backend not running");
    console.log(err);
  });
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  
  fetch(`${BaseUrl}login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);
    if (data.success) {
        localStorage.setItem("loggedIn", "true");

      
      window.location.href = "index.html";
    } else {
      alert("Invalid email or password");
    }
  })
  .catch(err => {
    alert("Backend not connected");
    console.log(err);
  });
}

function signup(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${BaseUrl}signup`, {   
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      alert("Account created successfully ✅");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Signup failed ❌");
    }
  })
  .catch(error => {
    console.error("Error:", error);
    alert("Something went wrong ❌");
  });
}





function downloadPNG() {

  console.log("Downloading PNG...");
  const card = document.getElementById("card");

  if (!card) {
    alert("Card not found");
    return;
  }

  html2canvas(card).then(canvas => {
    const link = document.createElement("a");
    link.download = "valentine-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}




const layer = document.getElementById("motion-layer");

function spawnItem() {
  const el = document.createElement("div");
  el.className = "motion-item";
  el.innerText = "💕🤍";

  el.style.left = Math.random() * 100 + "vw";

  
  const size = Math.random() * 18 + 12;
  el.style.fontSize = size + "px";

  
  const speed = Math.random() * 6 + 6;
  el.style.animationDuration = speed + "s";

  layer.appendChild(el);

  
  setTimeout(() => {
    el.remove();
  }, speed * 1000);
}


setInterval(spawnItem, 250);






el.innerText = Math.random() > 0.5 ? "🤍" : "💗";
setInterval(spawnItem, 180);




document.addEventListener("click", function () {
  const music = document.getElementById("bgMusic");
  if (music && music.paused) {
    music.play();
  }
}, { once: true });



