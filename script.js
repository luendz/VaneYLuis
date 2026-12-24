const progress = document.getElementById('progress');
function updateProgress(){const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?Math.min(100,100*scrollY/total):0)+'%';}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver'in window&&!reduced){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('seen');observer.unobserve(entry.target);}}},{threshold:0.1});
 document.querySelectorAll('.memory, .birth, .christmas').forEach(element=>{element.classList.add('reveal-ready');observer.observe(element);});
}
const letter=document.getElementById('letter');
const envelope=document.getElementById('openLetter');
const letterButton=document.getElementById('letterButton');
function openLetter(){
 if(!letter.hidden){letter.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});return;}
 letter.hidden=false;envelope.classList.add('open');envelope.setAttribute('aria-expanded','true');letterButton.setAttribute('aria-expanded','true');letterButton.innerHTML='Leer mi carta <span aria-hidden="true">♡</span>';
 requestAnimationFrame(()=>letter.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'}));
}
envelope.addEventListener('click',openLetter);letterButton.addEventListener('click',openLetter);
const dialog=document.getElementById('lightbox');
const largePhoto=document.getElementById('largePhoto');
const largeCaption=document.getElementById('largeCaption');
let lastPhoto=null;
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
 if(typeof dialog.showModal!=='function'){window.open(button.dataset.photo,'_blank','noopener');return;}
 lastPhoto=button;largePhoto.src=button.dataset.photo;largePhoto.alt=button.querySelector('img').alt;largeCaption.textContent=button.dataset.caption;dialog.showModal();
}));
dialog.querySelector('.close-photo').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{if(lastPhoto)lastPhoto.focus({preventScroll:true});});
