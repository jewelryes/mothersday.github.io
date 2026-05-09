const myImage = document.getElementById('myImage');
const messageContainer = document.getElementById("messageContainer");
const containerMain = document.getElementById("containerMain");
const myButton = document.getElementById("myButton");
const myText = document.getElementById("greeting");
const mesCon = document.getElementById("myParag");
const firstMes = document.getElementById("firstMessage");

myButton.addEventListener('click', ()=>{
  
  myButton.style.opacity="0";
  myText.style.opacity="1";
  firstMes.textContent="pwede mo i click and swipe yung mga pictures ma."
  if(containerMain.style.opacity="0"){
    containerMain.style.opacity="1";
  }
  else{
    containerMain.style.opacity="0";
  }
});
