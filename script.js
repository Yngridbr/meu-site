javascript
function scrollToTop(){
window.scrollTo({top:0, behavior:'smooth'});
}


function sendMessage(){
alert('Mensagem enviada! (exemplo)');
}


document.getElementById('year').textContent = new Date().getFullYear();
