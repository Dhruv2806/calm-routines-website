(function(){
 var root=document.documentElement;
 // Mobile menu
 var mb=document.getElementById('menuBtn'),menu=document.getElementById('menu');
 mb.addEventListener('click',function(){var o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
 // Theme toggle
 var tb=document.getElementById('theme');
 var dark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
 function setTheme(d){root.setAttribute('data-theme',d?'dark':'light');tb.textContent=d?'Light mode':'Dark mode';tb.setAttribute('aria-pressed',d)}
 setTheme(dark);
 tb.addEventListener('click',function(){dark=!dark;setTheme(dark)});
 // Routine progress
 var boxes=document.querySelectorAll('#list input'),fill=document.getElementById('fill'),
     bar=document.getElementById('bar'),count=document.getElementById('count'),msg=document.getElementById('msg');
 var notes=['Tick a step to begin.','Good start.','Keep going.','Over halfway.','One step left.','Routine complete. Nice work.'];
 function update(){
  var n=0;boxes.forEach(function(b){if(b.checked)n++});
  fill.style.width=(n/boxes.length*100)+'%';
  bar.setAttribute('aria-valuenow',n);
  count.textContent=n+' of '+boxes.length;
  msg.textContent=notes[n];
 }
 boxes.forEach(function(b){b.addEventListener('change',update)});
 // Reveal on scroll
 var els=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  els.forEach(function(el){io.observe(el)});
 }else{els.forEach(function(el){el.classList.add('in')})}
})();
