(function(){
var b=document.getElementById('burger'),m=document.getElementById('menu');
if(!b||!m)return;
function set(o){m.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Menu');document.body.classList.toggle('menu-open',o);}
b.addEventListener('click',function(){set(m.hidden);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){set(false);b.focus();}});
})();
