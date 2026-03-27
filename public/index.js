let data = {};
let usrname = "Anno";
let input = document.querySelector("input");
const button = document.querySelector("button");
let message_con = document.getElementById("message_con");
let typing_con = document.getElementById("typing_con");

//socket
const socket = io("http://localhost:3000/");

socket.on("connect", () => {});

button.addEventListener("click", () => {
  data = {
    usrname,
    data: input.value,
  };
  input.value = "";
    typing_con.innerHTML = " ";

  socket.emit("chat", data);
});
socket.on("chat", (d) => {
  message_con.innerHTML += `<div   class="pr-[25px] mt-[10px] text-[1vw] pl-[25px] rounded-[9px] h-[30px] bg-[white]/20 border border-white/30 back-drop-blur-[100px] text-blue-600">${d.data}</div>`;
});

input.addEventListener("keypress", () => {
  socket.emit("change", "someone is typping..");
});

socket.on("change", (d) => {
  typing_con.innerHTML = `<div class="pr-[25px] text-[1vw] pl-[25px] text-black/70 "><em> ${d}<em/></div>`;
  setTimeout(() => {
    typing_con.innerHTML = "";
  }, 3000);
});
