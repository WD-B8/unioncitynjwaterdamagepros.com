(function(){
  var btn=document.getElementById('menubtn'),menu=document.getElementById('mobilemenu');
  if(btn&&menu){btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.textContent=o?'✕':'☰';});}
  var fab=document.getElementById('fab'),foot=document.getElementById('sitefooter');
  if(fab&&foot&&'IntersectionObserver' in window){
    new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting);},{threshold:0}).observe(foot);
  }
})();
