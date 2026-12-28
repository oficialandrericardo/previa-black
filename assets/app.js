const $=s=>document.querySelector(s);
const btn=$('#foto-menu-btn'),painel=$('#foto-menu-panel');
function fechaPainel(){painel.hidden=true;btn.setAttribute('aria-expanded','false')}
btn.addEventListener('click',e=>{e.stopPropagation();const aberto=painel.hidden;painel.hidden=!aberto;btn.setAttribute('aria-expanded',String(aberto))});
document.addEventListener('click',e=>{if(!painel.hidden&&!painel.contains(e.target))fechaPainel()});
const folha=$('#folha');
function abreFolha(){const u=encodeURIComponent(location.href),t=encodeURIComponent(document.title);
 $('#sh-wa').href='https://wa.me/?text='+t+'%20'+u;
 $('#sh-x').href='https://twitter.com/intent/tweet?text='+t+'&url='+u;
 $('#sh-fb').href='https://www.facebook.com/sharer/sharer.php?u='+u;
 $('#sh-tg').href='https://t.me/share/url?url='+u+'&text='+t;
 folha.hidden=false;$('#sh-cancelar').focus()}
function fechaFolha(){folha.hidden=true}
document.querySelectorAll('[data-compartilhar]').forEach(b=>b.addEventListener('click',()=>{fechaPainel();abreFolha()}));
$('#sh-cancelar').addEventListener('click',fechaFolha);
folha.addEventListener('click',e=>{if(e.target===folha)fechaFolha()});
$('#sh-copiar').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.title+' '+location.href);$('#sh-copiar').textContent='Link copiado ✓'}catch(e){$('#sh-copiar').textContent='Copie o endereço da barra do navegador'}});
$('#sh-ig').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href})}catch(e){}}else{try{await navigator.clipboard.writeText(location.href)}catch(e){}alert('Link copiado. Cole nos Stories do Instagram.')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){fechaPainel();if(!folha.hidden)fechaFolha()}});
const subir=$('#subir');addEventListener('scroll',()=>{subir.hidden=scrollY<600},{passive:true});
subir.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
const h=new Date().getHours(),s=h<5?'Boa madrugada':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
let n=1;try{if(!sessionStorage.getItem('visita')){n=(+localStorage.getItem('visitas')||0)+1;localStorage.setItem('visitas',n);sessionStorage.setItem('visita','1')}else n=+localStorage.getItem('visitas')||1}catch(e){}
const el=$('#saudacao');if(el)el.textContent=s+' 👋 · Visita nº '+n.toLocaleString('pt-BR');
