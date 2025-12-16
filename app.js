const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

let score = 0;
let level = 1;

function updateUI() {
  document.getElementById("scoreValue").innerText = score;
  document.getElementById("levelValue").innerText = level;
  document.getElementById("progress").value = (score % 100);
}

function completeTask() {
  score += 10;
  if (score % 100 === 0) {
    level++;
  }
  document.getElementById("ding").play();
  updateUI();
}

function quizAnswer(ans) {
  if (ans === 20) {
    alert("Correct! +20 XP");
    score += 20;
  } else {
    alert("Wrong 😢");
  }
  updateUI();
}

function addHomework() {
  const hw = document.getElementById("hw").value;
  if (!hw) return;
  const li = document.createElement("li");
  li.innerText = hw;
  document.getElementById("hwList").appendChild(li);
  document.getElementById("hw").value = "";
}

function changeTheme(color) {
  document.body.style.background = color;
}

function toggleMode() {
  document.body.classList.toggle("dark");
  
  function signup() {
  auth.createUserWithEmailAndPassword(
    email.value, password.value
  ).then(() => alert("Signed up!"));
}

function login() {
  auth.signInWithEmailAndPassword(
    email.value, password.value
  ).then(() => alert("Logged in!"));
}

function logout() {
  auth.signOut().then(() => alert("Logged out"));
}

}
