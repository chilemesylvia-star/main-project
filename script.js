function checkQuiz(ans){
  document.getElementById('quizRes').innerHTML = ans==='Abuja' ? '✅ Correct! Well done!' : '❌ Try again!';
  document.getElementById('quizRes').style.color = ans==='Abuja' ? 'green' : 'red';
}
function orderProduct(name, price, colourId, sizeId){
  var c = document.getElementById(colourId).value;
  var s = document.getElementById(sizeId).value;
  var msg = "Hello Amarachi, I want to order " + name + " - Colour: " + c + " Size: " + s + " Price: ₦" + price.toLocaleString() + " from Mara's Store";
  window.open("https://wa.me/2349150625101?text=" + encodeURIComponent(msg), "_blank");
}
function sendContact(e){
  e.preventDefault();
  var n = document.getElementById('n').value;
  var m = document.getElementById('m').value;
  window.open("https://wa.me/2349150625101?text=" + encodeURIComponent("Hello Amarachi, I'm " + n + " - " + m), "_blank");
}
function checkQuiz(ans){
  document.getElementById('quizRes').innerHTML = ans==='Abuja' ? '✅ Correct! Well done!' : '❌ Try again!';
  document.getElementById('quizRes').style.color = ans==='Abuja' ? 'green' : 'red';
}
function orderProduct(name, price, colourId, sizeId){
  var c = document.getElementById(colourId).value;
  var s = document.getElementById(sizeId).value;
  var msg = "Hello Amarachi, I want to order " + name + " - Colour: " + c + " Size: " + s + " Price: ₦" + price.toLocaleString() + " from Mara's Store";
  window.open("https://wa.me/2349150625101?text=" + encodeURIComponent(msg), "_blank");
}
function sendContact(e){
  e.preventDefault();
  var n = document.getElementById('n').value;
  var m = document.getElementById('m').value;
  window.open("https://wa.me/2349150625101?text=" + encodeURIComponent("Hello Amarachi, I'm " + n + " - " + m), "_blank");
}