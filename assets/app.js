const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const btn=$('#foto-menu-btn'),painel=$('#foto-menu-panel');
const fechaPainel=()=>{painel.hidden=true;btn.setAttribute('aria-expanded','false')};
btn.addEventListener('click',e=>{e.stopPropagation();const a=painel.hidden;painel.hidden=!a;btn.setAttribute('aria-expanded',String(a))});
document.addEventListener('click',e=>{if(!painel.hidden&&!painel.contains(e.target))fechaPainel()});
const folha=$('#folha'),copiar=$('#sh-copiar');
function abreFolha(){const u=encodeURIComponent(location.href),t=encodeURIComponent(document.title.replace(/ \| oficialandrericardo$/,''));
$('#sh-wa').href='https://wa.me/?text='+t+'%20'+u;$('#sh-x').href='https://twitter.com/intent/tweet?text='+t+'&url='+u;
$('#sh-fb').href='https://www.facebook.com/sharer/sharer.php?u='+u;$('#sh-tg').href='https://t.me/share/url?url='+u+'&text='+t;
copiar.textContent='Copiar link';folha.hidden=false;$('#sh-cancelar').focus()}
const fechaFolha=()=>{folha.hidden=true};
$$('[data-compartilhar]').forEach(b=>b.addEventListener('click',()=>{fechaPainel();abreFolha()}));
$('#sh-cancelar').addEventListener('click',fechaFolha);
folha.addEventListener('click',e=>{if(e.target===folha)fechaFolha()});
copiar.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.title.replace(/ \| oficialandrericardo$/,'')+' @oficialandrericardo '+location.href);copiar.textContent='Link copiado ✓'}catch(e){copiar.textContent='Copie o endereço da barra do navegador'}});
$('#sh-ig').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href})}catch(e){}}
else{try{await navigator.clipboard.writeText(location.href)}catch(e){}alert('Link copiado. Cole nos Stories do Instagram.')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){fechaPainel();if(!folha.hidden)fechaFolha()}});
const subir=$('#subir');addEventListener('scroll',()=>{subir.hidden=scrollY<600},{passive:true});
subir.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
const h=new Date().getHours(),saud=h<5?'Boa madrugada':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
let n=1;try{if(!sessionStorage.getItem('visita')){n=(+localStorage.getItem('visitas')||0)+1;localStorage.setItem('visitas',n);sessionStorage.setItem('visita','1')}else n=+localStorage.getItem('visitas')||1}catch(e){}
const el=$('#saudacao');if(el)el.textContent=saud+' 👋 · Visita nº '+n.toLocaleString('pt-BR');
/* Comentario: pre-filtro local, nada publicado sozinho; envio pela conta da pessoa no Instagram */
const cx=$('#comentario');
if(cx){const aviso=$('#comentario-aviso'),chave='rascunho:'+location.pathname;
try{cx.value=localStorage.getItem(chave)||''}catch(e){}
cx.addEventListener('input',()=>{try{localStorage.setItem(chave,cx.value)}catch(e){}});
const regras=[[/https?:\/\/|www\.|\b[\w.+-]+@[\w-]+\.[\w.]+\b/i,'Tire link e e-mail: comente só com texto, sem colar endereço.'],
[/(\+?55[\s-]?)?(\(?\d{2}\)?[\s-]?)?9?\d{4}[\s-]?\d{4}\b|\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/,'Tire telefone e CPF: nunca cole dado pessoal em comentário.'],
[/\b(senha|pin|c[oó]digo de verifica|token|chave pix|cart[aã]o|cvv)\b/i,'Nunca cole senha, código, chave Pix ou cartão. Se alguém pediu, é golpe.'],
[/\b(fdp|porra|caralho|merda|idiota|imbecil|ot[aá]rio|burro|lixo|vagabund\w*|morre|matar|amea[çc]a)\b/i,'Vamos manter o respeito: reescreva sem ofensa.'],
[/(.)\1{7,}|(#\w+\s*){5,}|(@\w+\s*){4,}/,'Parece spam: escreva uma frase normal, sem repetição.']];
$('#comentario-enviar').addEventListener('click',async()=>{const v=cx.value.trim();
if(v.length<2){aviso.textContent='Escreva sua resposta primeiro 😄';return}
if(v===v.toUpperCase()&&v.length>25){aviso.textContent='Sem caixa alta gritada: escreva normal que eu leio igual.';return}
for(const[re,msg]of regras){if(re.test(v)){aviso.textContent=msg;return}}
aviso.textContent='';
const texto=($('#pergunta-comentar').textContent.trim()+'\n'+v+'\n'+location.href);
try{await navigator.clipboard.writeText(texto);aviso.textContent='Copiado ✓ Cole no Instagram que abriu.'}catch(e){aviso.textContent='Copie seu texto e cole no Instagram.'}
window.open('https://www.instagram.com/oficialandrericardo','_blank','noopener')})}
/* Mini curso: progresso so neste aparelho */
const aulas=$$('[data-aula]');
if(aulas.length){let feitas=[];try{feitas=JSON.parse(localStorage.getItem('mini-curso')||'[]')}catch(e){}
const marca=()=>{aulas.forEach(a=>{a.checked=feitas.includes(a.dataset.aula)});
const p=$('#progresso-curso');if(p)p.textContent='Seu progresso: '+feitas.length+' de '+aulas.length+' aulas'};
aulas.forEach(a=>a.addEventListener('change',()=>{feitas=a.checked?[...new Set([...feitas,a.dataset.aula])]:feitas.filter(x=>x!==a.dataset.aula);
try{localStorage.setItem('mini-curso',JSON.stringify(feitas))}catch(e){}marca()}));marca()}
/* Service worker leve: network-first, nao segura versao velha */
if('serviceWorker' in navigator){const s=document.currentScript;if(s&&s.dataset.sw)navigator.serviceWorker.register(s.dataset.sw).catch(()=>{})}
