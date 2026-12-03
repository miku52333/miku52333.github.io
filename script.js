const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
const navigationLinks = navigation.querySelectorAll("a");
const messageInput = document.getElementById("messageInput");
const showMessageButton = document.getElementById("showMessageButton");
const messageOutput = document.getElementById("messageOutput");
const currentYear = document.getElementById("currentYear");

// 打开或关闭手机端导航菜单
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.textContent = isOpen ? "✕" : "☰";
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// 点击导航链接后，自动关闭手机端菜单
navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// 显示用户输入的消息
function showMessage() {
  const message = messageInput.value.trim();

  if (message === "") {
    messageOutput.textContent = "请先输入一句话。";
    return;
  }

  messageOutput.textContent = `你输入了：${message}`;
  messageInput.value = "";
  messageInput.focus();
}

showMessageButton.addEventListener("click", showMessage);

// 在输入框中按 Enter 键也可以提交
messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    showMessage();
  }
});

// 自动显示当前年份
currentYear.textContent = new Date().getFullYear();
