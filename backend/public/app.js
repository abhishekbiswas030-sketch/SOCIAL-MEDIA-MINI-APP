//const API = "http://localhost:5000/api";
const API = "/api";  // relative path works on Render
let currentUser = localStorage.getItem("user");

async function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  alert(await res.text());
}

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    const data = await res.json();
    localStorage.setItem("user", data.user.username);
    window.location.href = "feed.html";
  } else {
    alert("Invalid login");
  }
}

async function addPost() {
  const text = document.getElementById("postText").value;

  await fetch(`${API}/posts/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, user: localStorage.getItem("user") })
  });

  loadPosts();
}

async function loadPosts() {
  const res = await fetch(`${API}/posts`);
  const posts = await res.json();
  const container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach(p => {
    container.innerHTML += `<div class="post"><b>${p.user}</b>: ${p.text}</div>`;
  });
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

if (window.location.pathname.includes("feed.html")) {
  loadPosts();
}
