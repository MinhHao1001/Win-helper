function dangNhap() {
  var user = document.getElementById("username").value;
  var pass = document.getElementById("password").value;
  var message = document.getElementById("message");

  var dungUser = "admin";
  var dungPass = "123";

  if (user === dungUser && pass === dungPass) {
    message.style.color = "green";
    message.innerText = "Succes!";
  } else {
    message.style.color = "red";
    message.innerText = "Error!";
  }
}

// === Lưu tài khoản vào localStorage (vẫn tồn tại sau khi tắt Go Live) ===

const USERS_KEY = 'users'; // nơi lưu user
const SESSION_KEY = 'session'; // nơi lưu thông tin đăng nhập hiện tại

// Lấy danh sách user
function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
}

// Lưu danh sách user
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Đăng ký tài khoản
function registerUser(username, password) {
  const users = getUsers();
  users[username] = password;
  saveUsers(users);
}

// Kiểm tra đăng nhập
function checkLogin(username, password) {
  const users = getUsers();
  return users[username] && users[username] === password;
}

// Lưu phiên đăng nhập
function saveSession(username) {
  localStorage.setItem(SESSION_KEY, username);
}

// Kiểm tra phiên đăng nhập hiện tại
function getSession() {
  return localStorage.getItem(SESSION_KEY);
}

// Xử lý nút Đăng nhập
const btnLogin = document.getElementById('btn-login');
if (btnLogin) {
  btnLogin.addEventListener('click', () => {
    const u = document.getElementById('username').value.trim();
    const p = document.getElementById('password').value;
    const msg = document.getElementById('message');

    if (checkLogin(u, p)) {
      msg.style.color = 'green';
      msg.textContent = 'Đăng nhập thành công!';
      saveSession(u);
      setTimeout(() => {
      window.location.href = 'home.html';
}, 500);

    } else {
      msg.style.color = 'red';
      msg.textContent = 'Sai tài khoản hoặc mật khẩu!';
    }
  });
}

// Xử lý nút Đăng ký
const btnRegister = document.getElementById('btn-register');
if (btnRegister) {
  btnRegister.addEventListener('click', () => {
    const u = document.getElementById('reg-username').value.trim();
    const p = document.getElementById('reg-password').value;
    const p2 = document.getElementById('reg-password2').value;
    const msg = document.getElementById('reg-message');

    if (!u || !p) {
      msg.textContent = 'Vui lòng nhập đầy đủ!';
      return;
    }
    if (p !== p2) {
      msg.textContent = 'Mật khẩu xác nhận không khớp!';
      return;
    }

    const users = getUsers();
    if (users[u]) {
      msg.textContent = 'Tên đăng nhập đã tồn tại!';
      return;
    }

    registerUser(u, p);
    msg.style.color = 'green';
    msg.textContent = 'Tạo tài khoản thành công!';
    setTimeout(() => (window.location.href = 'login.html'), 800);
  });
}

