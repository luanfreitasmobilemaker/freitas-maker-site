/* Não deixa o site ser aberto escondido dentro de outro site (clickjacking). */
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location.replace(window.self.location.href)}catch(e){}}
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const WA='553598917980';
const wa=(n,m)=>`https://wa.me/${String(n).replace(/\D/g,'')}${m?'?text='+encodeURIComponent(m):''}`;
const SV=[
 ['shows-e-eventos','01','Cobertura de Shows e Eventos','Shows, festivais e eventos registrados com energia e emoção, do palco aos bastidores.','img/luan-show-noite.webp'],
 ['casamentos','02','Cobertura de Casamentos','O seu grande dia contado como um filme, para reviver cada momento.','img/trabalhos/casamento-2.webp'],
 ['producao-de-videos','03','Produção de Vídeos','Vídeos sob medida, da ideia à edição final, prontos para publicar.','img/luan-gravando-mobile.webp'],
 ['videos-publicitarios','04','Vídeos Publicitários','Peças que valorizam a sua marca, o seu produto e vendem mais.','img/luan-bastidores-palco.webp'],
 ['conteudo-para-empresas','05','Conteúdo para Empresas','Conteúdo constante para redes sociais e comunicação da sua empresa.','img/trabalhos/premio-acaitp.webp'],
 ['producao-audiovisual','06','Produção Audiovisual','Projetos completos de vídeo com linguagem cinematográfica.','img/trabalhos/cadu-fernandes.webp'],
].map(([slug,n,t,d,img])=>({slug,n,t,d,img}));
const OUTROS={slug:'outros',n:'07',t:'Outros Projetos Audiovisuais',d:'Tem uma ideia diferente? Conte o seu projeto e vamos encontrar o melhor formato juntos.',img:''};
const ALL=()=>[...SV,OUTROS];
/* Opções de "Reserve sua data": somente estas quatro, nesta ordem, com os nomes definidos por Luan */
const RES=()=>[['shows-e-eventos','01','Cobertura de shows'],['casamentos','02','Pacote de casamentos'],['producao-de-videos','03','Vídeos para redes sociais'],['outros','04','Outros projetos audiovisuais']].flatMap(([sl,n,t])=>{const x=ALL().find(y=>y.slug===sl);return x?[{...x,n,t}]:[]});
const CATS=[['shows','Shows e Artistas'],['casamentos','Casamentos'],['eventos','Eventos'],['produtos','Produtos e Serviços'],['mobile','Audiovisual Mobile'],['corporativo','Corporativo']];
const FOTOS=[
 {t:'João Bosco & Vinícius',d:'Nos bastidores com a dupla.',img:'img/trabalhos/joao-bosco-vinicius.webp',g:'artistas',cat:'shows'},
 {t:'César Menotti & Fabiano',d:'Nos bastidores com a dupla.',img:'img/trabalhos/cesar-menotti-fabiano.webp',g:'artistas',cat:'shows'},
 {t:'Fernando & Sorocaba',d:'Com Fernando, da dupla Fernando & Sorocaba.',img:'img/trabalhos/fernando-sorocaba.webp',g:'artistas',cat:'shows'},
 {t:'Breno & Matheus',d:'Com Matheus Ben, da dupla Breno & Matheus.',img:'img/trabalhos/matheus-ben.webp',g:'artistas',cat:'shows'},
 {t:'Hugo & Léo',d:'Nos bastidores com a dupla Hugo & Léo.',img:'img/trabalhos/hugo-leo.webp',g:'artistas',cat:'shows'},
 {t:'Hugo & Guilherme',d:'Com Hugo, da dupla Hugo & Guilherme.',img:'img/trabalhos/hugo-guilherme.webp',g:'artistas',cat:'shows'},
 {t:'Bruno Cabral',d:'Com o cantor Bruno Cabral, na produção do show.',img:'img/trabalhos/bruno-cabral.webp',g:'artistas',cat:'shows'},
 {t:'Gleiber Ribeiro',d:'Nos bastidores com Gleiber Ribeiro.',img:'img/trabalhos/gleiber-ribeiro.webp',g:'artistas',cat:'shows'},
 {t:'Ao vivo no palco',d:'Registro ao vivo, no meio da energia do show.',img:'img/luan-show-noite.webp',g:'festivais',cat:'shows',b:1},
 {t:'Festival lotado',d:'Com Cadu Fernandes, fotógrafo de Jorge & Mateus.',img:'img/trabalhos/cadu-fernandes.webp',g:'festivais',cat:'eventos',b:1},
 {t:'Cobertura de evento',d:'Integrado à equipe de produção do evento.',img:'img/luan-gravando-mobile.webp',g:'festivais',cat:'eventos',b:1},
 {t:'Casamento de Gisele e Wamberto',d:'O grande dia registrado ao lado dos noivos.',img:'img/trabalhos/casamento-1.webp',g:'casamentos',cat:'casamentos'},
 {t:'Casamento de Carol e Evandro',d:'Mais um casal que confiou sua história à Freitas Maker.',img:'img/trabalhos/casamento-2.webp',g:'casamentos',cat:'casamentos'},
 {t:'Casamento de Damis e Welington',d:'Cerimônia registrada do início ao fim.',img:'img/trabalhos/casamento-3.webp',g:'casamentos',cat:'casamentos'},
  {t:'TV Alterosa',d:'Com Ademir Santos, da TV Alterosa.',img:'img/trabalhos/ademir-santos.webp',g:'especiais',cat:'eventos'},
 {t:'Pronto para gravar',d:'Atento a cada momento que merece ser registrado.',img:'img/luan-bastidores-palco.webp',g:'especiais',cat:'mobile',b:1},
 {t:'Credencial de equipe',d:'Staff oficial nos eventos que registra.',img:'img/trabalhos/luan-ensaio-cracha.webp',g:'especiais',b:1},
];
const ARTISTAS=["Jorge & Mateus", "Os Menotti", "Bruno & Barreto", "Hugo & Guilherme", "Fernando & Sorocaba", "Eduardo Costa", "Daniel", "Jiraya Uai", "Open Farra", "Festa Peão Campos Gerais 2025", "João Bosco & Vinícius", "César Menotti & Fabiano", "Hugo & Léo", "Breno & Matheus", "Bruno Cabral", "Gleiber Ribeiro", "Matheus Becati", "Brunex", "Bebendo e Valendo", "Becati Sem Limites", "Lucas Belinelli", "Grupo Griff", "Grupo Zero35", "Tom e Banda", "Bruninho Alves", "Batucada Maluca", "Athos Franklin", "Lidy & Wallace", "Débora Carvalho", "Zulubaba", "Matheus Machado"];
const GRUPOS=[['artistas','Artistas e shows'],['festivais','Festivais e grandes eventos'],['casamentos','Casamentos'],['corporativos','Corporativos'],['especiais','Produções especiais']];
const ETAPAS=[['recebido','Pedido recebido'],['pagamento_confirmado','Pagamento confirmado'],['em_producao','Em produção'],['finalizado','Produto finalizado'],['pronto_retirada','Pronto para retirada'],['enviado','Enviado'],['entregue','Entregue']];
const NE=Object.fromEntries([...ETAPAS,['cancelado','Cancelado']]);
const STC={pendente:'Aguardando análise',em_analise:'Em análise',necessita_contato:'Necessita de contato',confirmada:'Aprovado',recusada:'Recusado',concluida:'Concluído'};
const ABERTOS=['pendente','em_analise','necessita_contato'];const aberto=s=>ABERTOS.includes(s);
const PERIODOS=[['manha','Manhã'],['tarde','Tarde'],['noite','Noite'],['dia_inteiro','Dia inteiro'],['horario','Horário específico'],['a_combinar','A combinar']];const NPER=Object.fromEntries(PERIODOS);
const TIPOS0=['Cobertura de eventos','Casamentos','Aniversários e festas','Vídeos institucionais','Produção de conteúdo para redes sociais','Captação de vídeos','Edição de vídeos','Outros serviços'];
const ORIG={site:'Formulário do site',area_cliente:'Área do cliente',painel:'Registrada no painel'};
const EXPL={pendente:'Recebemos sua solicitação. A data ainda não está reservada: ela será analisada pela Freitas Maker.',em_analise:'A Freitas Maker está analisando a sua solicitação. A data ainda não está reservada.',necessita_contato:'A Freitas Maker precisa falar com você antes de decidir. Veja a mensagem abaixo ou chame no WhatsApp.',confirmada:'Data aprovada e reservada para você.',recusada:'Infelizmente não será possível atender esta data. Fale com a Freitas Maker para combinar outra.',concluida:'Serviço realizado. Obrigado pela confiança!'};
const STA={pendente:'Aguardando análise',em_analise:'Em análise',necessita_contato:'Necessita de contato',confirmada:'Aprovada',recusada:'Recusada',concluida:'Concluída'};
const STO={novo:'Novo',em_contato:'Em contato',convertido:'Virou pedido',arquivado:'Arquivado'};
const ENT={retirada:'Retirada',envio:'Envio',a_definir:'A combinar'};
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const HOJE=iso(new Date());
const ext=s=>{const[a,m,d]=s.split('-').map(Number);return `${d} de ${MES[m-1]} de ${a}`};
const curta=s=>s.split('-').reverse().join('/');
const fone=t=>{const d=String(t||'').replace(/\D/g,'');return d.length===11?`(${d.slice(0,2)}) ${d[2]} ${d.slice(3,7)}-${d.slice(7)}`:t||''};
const moeda=v=>v==null||v===''?null:Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const agora=()=>new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const uid=()=>Math.random().toString(36).slice(2,10);
const mask=v=>{let d=v.replace(/\D/g,'').slice(0,11);return d.length>10?`(${d.slice(0,2)}) ${d[2]} ${d.slice(3,7)}-${d.slice(7)}`:d.length>6?`(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d};

const PRODS0=[
 {id:'p1',slug:'bone-freitas-maker',nome:'Boné Freitas Maker',resumo:'O boné oficial da marca.',desc:'Boné com a identidade visual oficial da Freitas Maker.',pers:'Modelo oficial com a logo Freitas Maker.',preco:null,modo:'orcamento',botao:'Quero o meu',img:'img/produtos/bone-sim-preto.webp',imgs:['img/produtos/bone-sim-preto.webp','img/produtos/bone-sim-vermelho.webp','img/produtos/bone-sim-verde.webp','img/produtos/bone-sim-cinza.webp','img/produtos/bone-real-marinho.webp','img/produtos/bone-real-preto.webp','img/produtos/bone-personalizado.webp'],ativo:true},
 {id:'p2',slug:'bone-personalizado',nome:'Crie seu boné personalizado',resumo:'Seu boné com a sua logo e a sua identidade visual.',desc:'Para empresas, artistas, produtores de eventos, equipes, marcas e profissionais. Você envia a sua logo e nós transformamos em um boné com a cara da sua marca.',pers:'Envie a sua logo e as cores da sua marca. A quantidade e os detalhes são combinados no orçamento.',preco:null,modo:'orcamento',botao:'Personalize seu boné',img:'img/produtos/bone-sim-personalizado-preto.webp',imgs:['img/produtos/bone-sim-personalizado-preto.webp','img/produtos/bone-sim-personalizado-vermelho.webp','img/produtos/bone-sim-personalizado-marinho.webp','img/produtos/bone-personalizado-branco.webp'],ativo:true},
 {id:'p3',slug:'cracha-nfc',nome:'Crachá personalizado com cordão e NFC',resumo:'Identificação profissional moderna, com chip de aproximação.',desc:'Crachá personalizado + cordão personalizado + chip NFC de aproximação. Uma solução moderna para identificação profissional, empresas, eventos e networking: com um toque no celular, a pessoa acessa o seu contato, site ou redes sociais.',pers:'Arte do crachá e do cordão com a sua identidade visual. O conteúdo do chip NFC é definido com você.',preco:null,modo:'orcamento',botao:'Solicitar meu crachá',img:'img/produtos/cracha-frente.webp',imgs:['img/produtos/cracha-frente.webp','img/produtos/cracha-verso.webp','img/produtos/cracha-real.webp','img/trabalhos/luan-ensaio-cracha.webp','img/produtos/cracha-nfc.webp'],ativo:true},
];
let S={reservas:[],bloqueios:{},comps:[],tipos:TIPOS0,midias:[],clientes:[],produtos:PRODS0,orcamentos:[],pedidos:[],seq:1001,sessao:null,admin:false};

S.comps=S.comps||[];S.tipos=S.tipos&&S.tipos.length?S.tipos:TIPOS0;S.clientes.forEach(c=>{if(c.ativo===undefined)c.ativo=true});
const salvar=()=>{};
const cli=id=>S.clientes.find(c=>c.id===id);
const eu=()=>S.sessao?cli(S.sessao):null;

/* ── rotas ── */
const PAGS=['inicio','servicos','portfolio','loja','sobre','reservas','contato','conta','painel','produto'];
const NAV=[['inicio','Início'],['servicos','Serviços'],['portfolio','Portfólio'],['loja','Loja Freitas Maker'],['sobre','Sobre mim'],['reservas','Reservas'],['contato','Contato']];
$('#navd').innerHTML=NAV.map(([k,n])=>`<a href="#${k}">${n}</a>`).join('');
$('#mmn').innerHTML=NAV.map(([k,n],i)=>`<a class="it" href="#${k}"><b>0${i+1}</b><span class="t">${n}</span></a>`).join('');
document.querySelectorAll('.final-slot').forEach(s=>s.replaceWith($('#tpl-final').content.cloneNode(true)));
let produtoAtual=null;
function rota(){
  let h=location.hash.slice(1),p=h;
  if(h.startsWith('produto-')){p='produto';produtoAtual=h.slice(8)}
  if(!PAGS.includes(p))p='inicio';
  PAGS.forEach(x=>$('#p-'+x).classList.toggle('on',x===p));
  document.querySelectorAll('nav.dk a').forEach(a=>a.classList.toggle('on',a.hash==='#'+p||(p==='produto'&&a.hash==='#loja')));
  
  document.body.classList.toggle('rsv',p==='reservas');document.body.classList.toggle('adm',p==='painel');
  $('#ft').style.display=$('#hdr').style.display=p==='painel'?'none':'';
  document.body.classList.remove('mo');
  const volta=navegou();
  ({reservas:wz,painel:painel,portfolio:port,loja:loja,produto:produto,conta:conta,inicio:vitrine})[p]?.();
  obs();enquadrarTudo();
  const y=volta?(POS[IDX]||0):0;scrollTo({top:y,behavior:'instant'});
  if(volta)requestAnimationFrame(()=>setTimeout(()=>scrollTo({top:y,behavior:'instant'}),60));
}

/* ═══ voltar: histórico de navegação dentro do site (só nesta aba) ═══ */
const atualHash=()=>location.hash||'#inicio';
// cada passo do histórico recebe um número (history.state): voltar/avançar do navegador
// mantém o número; um clique em link cria um passo novo. Assim não há confusão entre os dois.
let IDX=null;const POS=(()=>{try{return JSON.parse(sessionStorage.getItem('fm-sim-pos')||'{}')}catch(e){return{}}})();let posTimer=0;
addEventListener('scroll',()=>{cancelAnimationFrame(posTimer);posTimer=requestAnimationFrame(()=>{if(IDX!=null){POS[IDX]=scrollY;try{sessionStorage.setItem('fm-sim-pos',JSON.stringify(POS))}catch(e){}}})},{passive:true});
function navegou(){const st=history.state;let percorreu=false;
  if(st&&typeof st.fmIdx==='number'){percorreu=IDX!=null&&st.fmIdx!==IDX;IDX=st.fmIdx}
  else{IDX=IDX==null?0:IDX+1;try{history.replaceState({fmIdx:IDX},'')}catch(e){}}
  return percorreu}
const lerNav=()=>({length:(history.state&&history.state.fmIdx||0)+1});
const voltarBtn=(destino='#inicio',rotulo='Voltar')=>`<button type="button" class="vlt" data-volta="${destino}" aria-label="${rotulo==='Voltar'?'Voltar para a página anterior':rotulo}"><i>←</i>${rotulo}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-volta]');if(!b)return;e.preventDefault();
  if(lerNav().length>1)history.back();else location.hash=b.dataset.volta});
['servicos','portfolio','loja','contato'].forEach(id=>$('#p-'+id+' .ph2 .w').insertAdjacentHTML('afterbegin',voltarBtn()));
$('#p-sobre .sb1>div').insertAdjacentHTML('afterbegin',voltarBtn());
$('#p-reservas .rs').insertAdjacentHTML('afterbegin',voltarBtn());

$('#nart').textContent=ARTISTAS.length;

/* ═══ enquadramento: o rosto fica centralizado e inteiro em qualquer quadro ═══ */
const FOCO={"img/bastidores-show-artista.webp": [45, 36, 1], "img/luan-bastidores-palco.webp": [47, 21, 1], "img/luan-gravando-mobile.webp": [48, 19, 1], "img/luan-retrato-bone.webp": [52, 21, 1], "img/luan-retrato.webp": [52, 21, 1], "img/luan-show-noite.webp": [30, 27, 1], "img/produtos/bone-personalizado-branco.webp": [50, 50, 1], "img/produtos/bone-personalizado.webp": [53, 28, 1], "img/produtos/bone-real-marinho.webp": [50, 50, 1], "img/produtos/bone-real-preto.webp": [50, 50, 1], "img/produtos/bone-sim-cinza.webp": [50, 50, 1], "img/produtos/bone-sim-personalizado-marinho.webp": [50, 50, 1], "img/produtos/bone-sim-personalizado-preto.webp": [50, 50, 1], "img/produtos/bone-sim-personalizado-vermelho.webp": [50, 50, 1], "img/produtos/bone-sim-preto.webp": [50, 50, 1], "img/produtos/bone-sim-verde.webp": [50, 50, 1], "img/produtos/bone-sim-vermelho.webp": [50, 50, 1], "img/produtos/cracha-frente.webp": [50, 50, 1], "img/produtos/cracha-nfc.webp": [50, 50, 1], "img/produtos/cracha-real.webp": [50, 50, 1], "img/produtos/cracha-verso.webp": [50, 50, 1], "img/trabalhos/ademir-santos.webp": [47, 32, 1], "img/trabalhos/bruno-cabral.webp": [46, 23, 1], "img/trabalhos/cadu-fernandes.webp": [38, 50, 1], "img/trabalhos/casamento-1.webp": [54, 35, 1], "img/trabalhos/casamento-2.webp": [51, 33, 1], "img/trabalhos/casamento-3.webp": [47, 29, 1], "img/trabalhos/cesar-menotti-fabiano.webp": [51, 22, 1], "img/trabalhos/fernando-sorocaba.webp": [50, 31, 1], "img/trabalhos/gleiber-ribeiro.webp": [49, 36, 1], "img/trabalhos/hugo-guilherme.webp": [50, 46, 1], "img/trabalhos/hugo-leo.webp": [38, 27, 1], "img/trabalhos/joao-bosco-vinicius.webp": [44, 31, 1], "img/trabalhos/luan-ensaio-cracha.webp": [54, 25, 1], "img/trabalhos/luan-ensaio-largo.webp": [54, 39, 1], "img/trabalhos/luan-ensaio.webp": [65, 37, 1], "img/trabalhos/luan-marca.webp": [54, 18, 1], "img/trabalhos/matheus-ben.webp": [45, 27, 1], "img/trabalhos/premio-acaitp.webp": [46, 36, 1]};
const chave=u=>(u||'').replace(/^url\(["']?|["']?\)$/g,'').replace(/^\.?\//,'').split('?')[0];
const focoDe=k=>{const e=(S.enq||{})[k];if(e)return[e.x,e.y,e.zoom];return FOCO[k]||[50,40,1]};
const TAM={};
function tamanho(k,cb){if(TAM[k])return cb(TAM[k]);const im=new Image();im.onload=()=>{TAM[k]=[im.naturalWidth,im.naturalHeight];cb(TAM[k])};im.src=k}
function enquadrar(el){const k=chave(el.style.backgroundImage);if(!k||/logo|perfil/.test(k))return;
  const bw=el.clientWidth,bh=el.clientHeight;if(!bw||!bh)return;
  tamanho(k,([iw,ih])=>{const f=el.dataset.fx!=null?[+el.dataset.fx,+el.dataset.fy,+el.dataset.fz]:focoDe(k);
    const sc=Math.max(bw/iw,bh/ih)*f[2],W=iw*sc,H=ih*sc;
    const L=Math.min(0,Math.max(bw-W,bw/2-f[0]/100*W)),T=Math.min(0,Math.max(bh-H,bh/2-f[1]/100*H));
    el.style.backgroundSize=`${W.toFixed(1)}px ${H.toFixed(1)}px`;el.style.backgroundPosition=`${L.toFixed(1)}px ${T.toFixed(1)}px`;el.style.backgroundRepeat='no-repeat'})}
const vistos=new WeakSet();const ro=new ResizeObserver(es=>es.forEach(e=>enquadrar(e.target)));
function enquadrarTudo(raiz=document){raiz.querySelectorAll('[style*="background-image"]').forEach(el=>{if(!vistos.has(el)){vistos.add(el);ro.observe(el)}enquadrar(el)})}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.style&&n.style.backgroundImage)enquadrarTudo(n.parentElement||document);else enquadrarTudo(n)}})}).observe(document.body,{childList:true,subtree:true});
enquadrarTudo();


addEventListener('hashchange',rota);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'-40px'});
function obs(){document.querySelectorAll('.rv:not(.on)').forEach(el=>io.observe(el))}
addEventListener('scroll',()=>$('#hdr').classList.toggle('s',scrollY>24),{passive:true});
$('#hb').onclick=()=>{document.body.classList.toggle('mo');$('#hb').setAttribute('aria-label',document.body.classList.contains('mo')?'Fechar menu':'Abrir menu')};

/* hero */
const HI=['img/luan-show-noite.webp','img/trabalhos/cadu-fernandes.webp','img/trabalhos/joao-bosco-vinicius.webp','img/trabalhos/casamento-1.webp','img/luan-gravando-mobile.webp'];
$('#slides').innerHTML=HI.map((u,i)=>`<div class="sl${i?'':' on'}" style="background-image:url(${u})"></div>`).join('');
let hi=0;setInterval(()=>{const s=document.querySelectorAll('.sl');s[hi].classList.remove('on');hi=(hi+1)%s.length;s[hi].classList.add('on')},5200);
function titulo(txt){const w=txt.replace(/\.$/,'').split(' ');const u=w.pop();$('#h1').innerHTML=w.map((x,i)=>`<span><b style="font-weight:inherit;animation-delay:${.9+i*.07}s">${esc(x)}&nbsp;</b></span>`).join('')+`<span><em style="animation-delay:${.9+w.length*.07}s">${esc(u)}.</em></span>`}
titulo(S.heroTitulo||'Imagens que fazem viver a emoção do seu evento.');if(S.heroSub)$('#hsub').textContent=S.heroSub;
const t0=performance.now();(function tc(){const t=performance.now()-t0,s=Math.floor(t/1000),p=n=>String(n).padStart(2,'0');$('#tc').textContent=`${p(Math.floor(s/3600))}:${p(Math.floor(s/60)%60)}:${p(s%60)}:${p(Math.floor(t%1000/41.67))}`;requestAnimationFrame(tc)})();
$('#mq').innerHTML=[...RES(),...RES()].map(s=>`<span class="t">${s.t}</span>`).join('');

/* serviços */

/* ═══ ícones dos serviços (os mesmos do site real) ═══ */
const ICS={"microfone": "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"11\" rx=\"3\" /> <path d=\"M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7\" />", "aliancas": "<circle cx=\"8.2\" cy=\"14.8\" r=\"5.7\" /> <circle cx=\"15.8\" cy=\"14.8\" r=\"5.7\" /> <path d=\"M8.2 9.1 6.4 6.6 8.2 4.3 10 6.6z\" />", "camera": "<rect x=\"2.5\" y=\"7\" width=\"13\" height=\"10\" rx=\"1.5\" /> <path d=\"m15.5 10.5 6-3.5v10l-6-3.5\" /> <circle cx=\"6\" cy=\"10\" r=\"1\" fill=\"currentColor\" stroke=\"none\" />", "megafone": "<path d=\"M3 10v4h3l9 4.5v-13L6 10H3zM6 14l1.6 5.5h2.6L9 15M18.5 9a4 4 0 0 1 0 6M20.5 6.5a7.5 7.5 0 0 1 0 11\" />", "predio": "<path d=\"M4 21V5.5L12 3v18M12 21V9.5l8 2.5v9M2.5 21h19M7 8h2M7 11.5h2M7 15h2M15 14.5h2M15 17.5h2\" />", "claquete": "<path d=\"M3 10h18v10H3z\" /> <path d=\"m3 10-.7-3.6 16.8-3.3.7 3.6L3 10zM7.6 5.3l2.6 3.3M12.8 4.3l2.6 3.3\" />", "bolo": "<path d=\"M4 21h16M5.5 21v-8h13v8M5.5 16.5c2.2 1.4 4-1.4 6.5 0s4.3 1.4 6.5 0M9 13v-3M12 13v-3M15 13v-3\" /> <path d=\"M9 7.6c-.8-.7 0-1.6 0-2.6.8.9 1 1.9 0 2.6zM12 7.6c-.8-.7 0-1.6 0-2.6.8.9 1 1.9 0 2.6zM15 7.6c-.8-.7 0-1.6 0-2.6.8.9 1 1.9 0 2.6z\" />", "celular": "<rect x=\"6.5\" y=\"2\" width=\"11\" height=\"20\" rx=\"2\" /> <path d=\"M10.5 18.5h3M12 13.6l-2.1-2a1.35 1.35 0 0 1 2.1-1.7 1.35 1.35 0 0 1 2.1 1.7z\" />", "edicao": "<circle cx=\"6\" cy=\"6.5\" r=\"2.8\" /> <circle cx=\"6\" cy=\"17.5\" r=\"2.8\" /> <path d=\"M8.3 8 20 18.5M8.3 16 20 5.5M14 12h.01\" />", "foto": "<path d=\"M3 8h4l2-3h6l2 3h4v12H3z\" /> <circle cx=\"12\" cy=\"13.5\" r=\"3.6\" />", "palco": "<path d=\"M3.5 20.5 8.3 9.2l6.5 6.5-11.3 4.8zM6.2 14.2l3.6 3.6M11.5 8c.4-1.8 2-2.5 3.4-1.6M16 12.5c1.6-.6 3.2-.1 3.9 1.2M14.2 3.2l.5 1.8M20.8 8.2l-1.8.5M19.6 3.6l-1.2 1.2M10 4.5h.01M21 17h.01\" />", "outros": "<path d=\"M12 3.5 13.9 10l6.6 2-6.6 2L12 20.5 10.1 14 3.5 12l6.6-2L12 3.5zM19 3.5v3M17.5 5h3\" />"};
function chaveIcone(t){t=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(/casament|noiv/.test(t))return'aliancas';if(/anivers|festa|infantil|debutante/.test(t))return'bolo';if(/rede|social|instagram|reels|conteudo/.test(t))return'celular';if(/edic|montag/.test(t))return'edicao';
 if(/publicit|propaganda|comercia|anuncio/.test(t))return'megafone';if(/institucion|empresa|corporativ/.test(t))return'predio';if(/audiovisual|clipe|filme/.test(t))return'claquete';if(/ensaio|foto/.test(t))return'foto';
 if(/show|musica|cantor|banda/.test(t))return'microfone';if(/evento|cobertura|festival/.test(t))return'palco';if(/video|captac|filmag|grava/.test(t))return'camera';return'outros'}
const icone=(t,tr=1.5)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${tr}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICS[chaveIcone(t)]}</svg>`;
const thumb=(s,cls='th')=>`<span class="${cls} ty ic">${icone(s.slug+' '+s.t)}</span>`;
$('#svl').innerHTML=RES().map(s=>`<li class="rv"><a href="#reservas" data-svc="${s.slug}"><span class="n">${s.n}</span>${thumb(s)}<span><h3>${s.t}</h3><p>${s.d}</p></span><span class="ar">→</span></a></li>`).join('');
$('#scg').innerHTML=RES().map(s=>`<article class="sco rv"><div class="im fr ty ic"><b>${s.n}</b>${icone(s.slug+' '+s.t,1.1)}<span class="t ts">${s.n}</span></div><div class="bd"><h2>${s.t}</h2><p>${s.d}</p><a href="#reservas" data-svc="${s.slug}" class="btn b1" style="align-self:flex-start;margin-top:12px">Quero contratar →</a></div></article>`).join('');
document.addEventListener('click',e=>{const a=e.target.closest('[data-svc]');if(a){const ok=RES().some(x=>x.slug===a.dataset.svc);R={...R0(),svc:ok?a.dataset.svc:'',etapa:ok?1:0}}});

/* carrosséis */
const card=(m,i,src)=>`<button class="cd fr" style="background-image:url(${m.img||''})" data-lb="${src}:${i}"><div class="cx ts">${m.cat?`<small>${CATS.find(c=>c[0]===m.cat)?.[1]||''}</small>`:''}<h4>${esc(m.t)}</h4>${m.d?`<p>${esc(m.d)}</p>`:''}</div></button>`;
let gx='artistas';
function xp(){$('#xtabs').innerHTML=GRUPOS.map(([id,n])=>`<button class="${id===gx?'on':''}" data-g="${id}">${n}</button>`).join('');$('#xsc').innerHTML=FOTOS.map((f,i)=>f.g===gx?card(f,i,'f'):'').join('')}
xp();$('#xtabs').onclick=e=>{const b=e.target.closest('[data-g]');if(b){gx=b.dataset.g;xp()}};
$('#bsc').innerHTML=FOTOS.map((f,i)=>f.b?card(f,i,'f'):'').join('');
$('#art').innerHTML=ARTISTAS.map((a,i)=>`<span>${esc(a)}${i<ARTISTAS.length-1?'<i>/</i>':''}</span> `).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b){const s=document.getElementById(b.dataset.sc);s.scrollBy({left:+b.dataset.d*s.clientWidth*.8,behavior:'smooth'})}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(!b)return;const[src,i]=b.dataset.lb.split(':');const m=src==='f'?FOTOS[i]:src==='pf'?FOTOS.filter(f=>f.cat)[i]:S.midias[i];$('#lbt').textContent=m.t;$('#lbb').innerHTML=(m.img?`<img src="${m.img}" alt="${esc(m.t)}">`:'');$('#lbx').classList.add('on')});
$('#lbc').onclick=()=>$('#lbx').classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')$('#lbx').classList.remove('on')});
let pf='todos';
function port(){const l=S.midias.length?S.midias:FOTOS.filter(f=>f.cat),cs=CATS.filter(c=>l.some(m=>m.cat===c[0]));
 $('#pch').innerHTML=l.length?[['todos','Todos'],...cs].map(([id,n])=>`<button class="${id===pf?'on':''}" data-pf="${id}">${n}</button>`).join(''):'';
 const v=l.map((m,i)=>[m,i]).filter(([m])=>pf==='todos'||m.cat===pf);
 $('#pgr').innerHTML=l.length?`<div class="pgr">${v.map(([m,i])=>card(m,i,S.midias.length?'m':'pf')).join('')}</div>`:`<div class="vz"><p class="t" style="font-size:1.7rem">Novas fotos em breve</p><p class="muted" style="max-width:460px;margin:16px auto 0;font-size:.9rem">Aqui entram as fotografias e os Reels reais da Freitas Maker, cadastrados pelo painel. Enquanto isso, acompanhe no Instagram.</p><a href="https://www.instagram.com/freiitasmaker/" target="_blank" rel="noopener noreferrer" class="btn b1" style="margin-top:24px">Ver no Instagram</a></div>`}
/* ── PORTFÓLIO: carrossel de projetos (GIFs originais enviados por Luan) ── */
const PROJ=[['Jorge & Mateus','','jorge-e-mateus','https://www.instagram.com/reel/DOjybj9jjX5/?hvrq=ZWZqYjhja3RscGMw'],
 ['Lucas Belinelli','','lucas-belinelli','https://www.instagram.com/reel/Dg5eP3pgfem/?bqrl=MXEwcTNoM3BvYjlxdw=='],
 ['Bruno & Barreto','','bruno-e-barreto','https://www.instagram.com/reel/DU3uGWUkfs_/?fqnt=NGYweGJpYWN6d3Jr'],
 ['João Bosco & Vinícius','','joao-bosco-e-vinicius','https://www.instagram.com/reel/DXzwzQKgnW_/?dmpr=Mmg2N2IyYmg4czNq'],
 ['Bruno Cabral','Formatura','bruno-cabral-formatura','https://www.instagram.com/reel/Dg0XsqGBlfr/?gwpx=bHp2Nng5b2Z2Y2tq'],
 ['Bruno Cabral','Nosso Haras · 1º vídeo','bruno-cabral-nosso-haras-1','https://www.instagram.com/reel/DbCYBe-ukkB/?avpt=MTUyYWlsa241NjNtdw=='],
 ['Bruno Cabral','Nosso Haras · 2º vídeo','bruno-cabral-nosso-haras-2','https://www.instagram.com/reel/DbeNmcSJCJ-/?dmpr=bTF5MTl3bm12OHN4']];
/* fila de download dos GIFs: um por vez, na ordem do carrossel */
const PJFILA=(function(){let ativos=0;const f=[];const prox=()=>{f.sort((a,b)=>a.o-b.o);while(ativos<1&&f.length){ativos++;const it=f.shift();let feito=0;it.ini(()=>{if(!feito){feito=1;ativos--;prox()}})}};return(o,ini)=>{f.push({o,ini});prox()}})();
['#pjsc','#pjsc2'].forEach(function(id){const sc=$(id);if(!sc)return;
 sc.innerHTML=PROJ.map(([n,d,f,l])=>`<div class="pjw"><a class="cd fr" href="${l}" target="_blank" rel="noopener noreferrer" aria-label="Assistir ${esc(n)}${d?' – '+esc(d):''} no Instagram"><img class="cp" data-capa="img/portfolio/capas/${f}.webp" alt="" aria-hidden="true" width="240" height="426" decoding="async"><img data-src="img/portfolio/${f}.gif" data-ordem="${PROJ.findIndex(x=>x[2]===f)}" alt="Prévia do vídeo de ${esc(n)}${d?' – '+esc(d):''}" width="240" height="426" decoding="async"><div class="cx ts"><h4>${esc(n)}</h4>${d?`<p>${esc(d)}</p>`:''}<span class="vv">Ver vídeo completo</span></div></a></div>`).join('');
 const carregar=im=>{if(im.dataset.fila)return;im.dataset.fila=1;const c=im.previousElementSibling;if(c&&!c.src)c.src=c.dataset.capa;PJFILA(+im.dataset.ordem,fim=>fim())};
 if(!('IntersectionObserver' in window)){sc.querySelectorAll('img[data-src]').forEach(carregar);return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){carregar(e.target);io.unobserve(e.target)}}),{root:sc,rootMargin:'0px 320px'});
 const vis=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){vis.disconnect();sc.querySelectorAll('img[data-src]').forEach(i=>io.observe(i))}},{rootMargin:'300px 0px'});
 vis.observe(sc)});
$('#pch').onclick=e=>{const b=e.target.closest('[data-pf]');if(b){pf=b.dataset.pf;port()}};

/* ── LOJINHA ── */
const pcard=p=>`<a class="pc pk rv" href="#produto-${p.slug}"><div class="im" style="background-image:url(${p.img})"></div><div class="bd"><h3>${esc(p.nome)}</h3><p>${esc(p.resumo)}</p>${/bone-sim-|bone-personalizado-branco\.|cracha-(frente|verso)\./.test(p.img)?'<small class="il">Imagem ilustrativa</small>':''}<b class="pr">${p.preco!=null?moeda(p.preco):'Sob orçamento'}</b><span class="vr">${esc(p.botao)} →</span></div></a>`;
function vitrine(){$('#vitrine').innerHTML=S.produtos.filter(p=>p.ativo).slice(0,3).map(pcard).join('');obs()}
function loja(){$('#lojag').innerHTML=S.produtos.filter(p=>p.ativo).map(pcard).join('');obs()}
let PF={};
const ILU=/bone-sim-|bone-personalizado-branco\.|cracha-(frente|verso)\./;let gi=0,gslug='';
function galeria(p){const l=p.imgs&&p.imgs.length?p.imgs:[p.img];if(gslug!==p.slug){gi=0;gslug=p.slug}if(gi>=l.length)gi=0;const u=l[gi];
 return `<div class="fr" style="position:relative;aspect-ratio:4/5;background:var(--i8) center/cover;background-image:url(${u})" role="img" aria-label="${esc(p.nome)}"><span class="bdg">${ILU.test(u)?'Imagem ilustrativa':'Foto real'}</span></div>${l.length>1?`<p class="muted" style="font-size:.75rem;margin:12px 0 0">Imagens ilustrativas e fotos reais do produto. Toque para ver.</p><div class="gth">${l.map((x,i)=>`<button type="button" data-gi="${i}" class="${i===gi?'on':''}" style="background-image:url(${x})" aria-label="Foto ${i+1}"></button>`).join('')}</div>`:''}`}
function produto(){const p=S.produtos.find(x=>x.slug===produtoAtual);if(!p){$('#pdw').innerHTML='<p>Produto não encontrado.</p>';return}
 const compra=p.modo==='compra'&&p.preco!=null,c=eu();
 if(!PF.slug||PF.slug!==p.slug)PF={slug:p.slug,qtd:1,pers:'',ent:'a_definir',nome:c?.nome||'',tel:c?fone(c.tel):'',email:c?.email||'',emp:'',q:'',det:'',err:'',feito:null};if(window.FM&&FM.perfil){PF.nome=FM.perfil.nome||'';PF.tel=FM.perfil.telefone?mask(FM.perfil.telefone):'';PF.email=FM.perfil.email||''}
 let a='';
 if(PF.feito){const ped=PF.feito.tipo==='pedido';a=`<div class="box" style="margin-top:28px;text-align:center"><div class="ok">✓</div><p class="t" style="font-size:1.5rem;margin-top:18px">${ped||PF.feito.salvo?'Pedido <em>registrado!</em>':'Falta só <em>um toque!</em>'}</p><p class="muted" style="font-size:.9rem">${ped?'O pagamento e a entrega são combinados com a Freitas Maker, e você acompanha cada etapa em Área do cliente → Meus produtos.':(PF.feito.salvo?'Seu pedido de orçamento foi salvo e você acompanha cada etapa na sua área do cliente. Se quiser, envie sua logo pelo WhatsApp.':'Toque abaixo para enviar seu pedido de orçamento pelo WhatsApp. Isso ainda não é uma compra confirmada. <a href="#conta" style="text-decoration:underline">Entre na sua conta</a> para acompanhar pelo site.')}</p><p style="font-family:monospace">${PF.feito.cod}</p><div style="display:grid;gap:10px;margin-top:18px"><a class="btn bw" target="_blank" rel="noopener noreferrer" href="${wa(WA,ped?`Olá, Freitas Maker! Acabei de fazer o pedido ${PF.feito.cod} pelo site: ${PF.qtd}x ${p.nome}. Gostaria de combinar o pagamento e a entrega.`:[`Olá, Freitas Maker! Quero um orçamento pelo site (${PF.feito.cod}).`,``,`Produto: ${p.nome}`,`Nome: ${PF.nome}`,PF.emp?`Empresa/marca: ${PF.emp}`:null,PF.q?`Quantidade: ${PF.q}`:null,PF.arte?`Logo/arte: ${PF.arte}`:null,PF.det?`Detalhes: ${PF.det}`:null,``,`Posso enviar minha logo por aqui.`].filter(l=>l!==null).join('\n'))}">Enviar pelo WhatsApp</a></div>${PF.feito.salvo?'<a class="btn b2" style="margin-top:10px;display:flex" href="#conta">Acompanhar meu pedido</a>':''}</div>`}
 else if(compra){a=`<div style="display:grid;gap:18px;margin-top:28px"><div style="display:flex;justify-content:space-between;align-items:flex-end"><label class="fl"><span>Quantidade</span><div class="qt"><button data-q="-1" aria-label="Diminuir">−</button><input class="in" id="qtd" inputmode="numeric" value="${PF.qtd}"><button data-q="1" aria-label="Aumentar">+</button></div></label><p style="margin:0;text-align:right"><small class="muted">Total</small><br><b style="font:700 1.3rem Archivo">${moeda(p.preco*PF.qtd)}</b></p></div>
  <label class="fl"><span>Personalização / observações</span><textarea class="in" id="pers" rows="3" placeholder="Tamanho, cor, nome, detalhes...">${esc(PF.pers)}</textarea></label>
  <div><span class="fl"><span>Entrega</span></span><div class="ent">${[['retirada','Retirar'],['envio','Receber'],['a_definir','A combinar']].map(([k,n])=>`<button data-ent="${k}" class="${PF.ent===k?'on':''}">${n}</button>`).join('')}</div></div>
  ${PF.err?`<div class="al e">${PF.err}</div>`:''}
  ${c?`<button class="btn b3" id="comprar">${esc(p.botao)} →</button>`:`<div class="box"><p class="muted" style="margin:0 0 12px;font-size:.9rem">Para comprar e acompanhar o pedido, entre na sua conta.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><a class="btn b1" href="#conta" data-voltar="produto-${p.slug}">Entrar</a><a class="btn b2" href="#conta" data-voltar="produto-${p.slug}" data-criar="1">Criar conta</a></div></div>`}
  <p class="muted" style="font-size:.75rem;margin:0">O pagamento e a entrega são combinados com a Freitas Maker após o registro do pedido.</p></div>`}
 else{a=`<form id="orf" class="box" style="display:grid;gap:14px;margin-top:28px" novalidate><p class="t" style="font-size:1.1rem">${esc(p.botao)}</p><div class="g2c">
  <label class="fl"><span>Nome *</span><input class="in" name="nome" value="${esc(PF.nome)}"></label><label class="fl"><span>WhatsApp *</span><input class="in" name="tel" type="tel" inputmode="tel" value="${esc(PF.tel)}" placeholder="(35) 9 9999-9999"></label>
  <label class="fl"><span>E-mail</span><input class="in" name="email" type="email" value="${esc(PF.email)}"></label><label class="fl"><span>Empresa / marca</span><input class="in" name="emp" value="${esc(PF.emp)}"></label>
  <label class="fl"><span>Quantidade aproximada</span><input class="in" name="q" inputmode="numeric" value="${esc(PF.q)}"></label><label class="fl"><span>Link da sua logo/arte</span><input class="in" name="arte" value="${esc(PF.arte||'')}" placeholder="Google Drive, Instagram..."></label>
  <label class="fl c2"><span>Como você imagina?</span><textarea class="in" name="det" rows="3" placeholder="Cores, onde vai a logo, prazo desejado, evento...">${esc(PF.det)}</textarea></label></div>
  ${PF.err?`<div class="al e">${PF.err}</div>`:''}<button class="btn b3">Solicitar orçamento →</button><p class="muted" style="font-size:.75rem;margin:0">Você também pode enviar a sua logo depois, pelo WhatsApp.</p></form>`}
 $('#pdw').innerHTML=`<div>${voltarBtn('#loja','Voltar à Loja Freitas Maker')}${galeria(p)}</div>
 <div><h1 class="t">${esc(p.nome)}</h1><p style="font:700 1.5rem Archivo;font-stretch:110%;margin:18px 0 0">${p.preco!=null?moeda(p.preco):'<span class="muted">Valor sob orçamento</span>'}</p><p class="muted" style="margin-top:20px;font-size:1.02rem">${esc(p.desc)}</p>${p.pers?`<div class="pers"><p class="lb" style="font-size:.58rem;color:var(--azul2)">Personalização</p><p style="margin:8px 0 0;font-size:.92rem;color:rgba(255,255,255,.78)">${esc(p.pers)}</p></div>`:''}${a}</div>`}
$('#pdw').addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;if(t.dataset.gi){gi=+t.dataset.gi;const ps=$('#pers');if(ps)PF.pers=ps.value;return produto()}const p=S.produtos.find(x=>x.slug===produtoAtual);
 if(t.dataset.q){PF.qtd=Math.max(1,Math.min(500,PF.qtd+ +t.dataset.q));PF.pers=$('#pers').value;produto()}
 if(t.dataset.ent){PF.ent=t.dataset.ent;PF.pers=$('#pers').value;produto()}
 if(t.dataset.voltar){sessionVoltar=t.dataset.voltar;CT.modo=t.dataset.criar?'criar':'entrar'}
 if(t.id==='comprar'){PF.pers=$('#pers').value;const c=eu();const cod='PED-'+(S.seq++);const puladas=PF.ent==='retirada'?['enviado']:PF.ent==='envio'?['pronto_retirada']:[];
  S.pedidos.unshift({id:uid(),codigo:cod,cliente:c.id,produto:p.id,nome:p.nome,img:p.img,qtd:PF.qtd,valor:+(p.preco*PF.qtd).toFixed(2),pers:PF.pers,obs:'',interna:'',ent:PF.ent,entInfo:'',prev:'',rast:'',link:'',origem:'site',etapa:'recebido',puladas,hist:[{e:'recebido',d:'Pedido registrado pelo site',q:agora()}],novo:true,criado:HOJE});
  salvar();PF.feito={tipo:'pedido',cod};produto()}});
$('#pdw').addEventListener('input',e=>{if(e.target.id==='qtd'){PF.qtd=Math.max(1,Math.min(500,+e.target.value.replace(/\D/g,'')||1))}if(e.target.name==='tel')e.target.value=mask(e.target.value)});
$('#pdw').addEventListener('submit',e=>{e.preventDefault();const f=e.target,p=S.produtos.find(x=>x.slug===produtoAtual);['nome','tel','email','emp','q','det','arte'].forEach(k=>PF[k]=f.elements[k].value);
 if(PF.nome.trim().length<3){PF.err='Informe seu nome completo.';return produto()}if(PF.tel.replace(/\D/g,'').length<10){PF.err='Informe um WhatsApp válido com DDD.';return produto()}
 if(window.FM&&FM.user){const b=f.querySelector('button.b3');if(b){b.disabled=true;b.textContent='Enviando…'}FM.criarPedido({produto:p.nome,quantidade:PF.q.trim().slice(0,20),empresa:PF.emp.trim(),arte:PF.arte.trim().slice(0,300),detalhes:PF.det.trim()}).then(c=>{PF.err='';PF.feito={tipo:'orcamento',cod:c,salvo:true};produto()}).catch(()=>{PF.err='Não foi possível salvar agora. Tente de novo.';produto()});return}
 const cod='ORC-'+uid().slice(0,6).toUpperCase();S.orcamentos.unshift({id:uid(),cod,produto:p.id,produtoNome:p.nome,cliente:S.sessao,nome:PF.nome,tel:PF.tel.replace(/\D/g,''),email:PF.email,emp:PF.emp,q:PF.q,det:PF.det,arte:f.elements.arte.value,status:'novo',criado:agora()});
 salvar();PF.err='';PF.feito={tipo:'orcamento',cod};produto()});
let sessionVoltar=null;

/* ── calendário ── */
const confirmadas=d=>S.reservas.filter(r=>r.data===d&&r.status==='confirmada');
function marcPublico(){const m={};S.reservas.forEach(r=>{if(r.status!=='confirmada')return;if(!r.hi)m[r.data]={x:1};else if(!m[r.data])m[r.data]={pa:1}});Object.keys(S.bloqueios).forEach(d=>m[d]={x:1});(window.FM?FM.ocupadas:[]).forEach(d=>m[d]={x:1});(S.comps||[]).forEach(c=>{if(c.bloq)m[c.data]={x:1}});
 for(const d in m)if(m[d].pa)m[d].per=confirmadas(d).filter(r=>r.hi).map(r=>`${r.hi}–${r.hf}`).join(', ');return m}
function cal(sel,marc,{publico,base}){const[a,m]=base.split('-').map(Number);const pri=new Date(a,m-1,1),tot=new Date(a,m,0).getDate();const volta=!publico||base>HOJE.slice(0,7);
 let h=`<div class="cal" data-base="${base}"><div class="hd2"><button data-mv="-1" ${volta?'':'disabled'} aria-label="Mês anterior">←</button><span class="m">${MES[m-1]} <span style="opacity:.4">${a}</span></span><button data-mv="1" aria-label="Próximo mês">→</button></div><div class="gd">`;
 h+=['dom','seg','ter','qua','qui','sex','sáb'].map(d=>`<div class="dw">${d}</div>`).join('')+'<div></div>'.repeat(pri.getDay());
 for(let i=1;i<=tot;i++){const d=iso(new Date(a,m-1,i)),k=marc[d];const pas=d<HOJE;
  if(publico){const x=k?.x;h+=`<button class="d${x?' x':''}${k?.pa?' pa':''}${sel===d?' sel':''}" data-dia="${d}" ${pas||x?'disabled':''} aria-label="${i} de ${MES[m-1]}${x?', indisponível':''}">${i}</button>`}
  else h+=`<button class="d ${sel===d?'sel':k?k.c:''}" data-dia="${d}" style="${pas?'opacity:.45':''}">${i}${k&&k.q?`<sup>${k.q}</sup>`:''}${k&&k.cp?'<i class="cpd"></i>':''}</button>`}
 return h+'</div></div>'}
const mover=(base,d)=>{const[a,m]=base.split('-').map(Number);return iso(new Date(a,m-1+d,1)).slice(0,7)};

/* ── RESERVA ── */
const R0=()=>({etapa:0,svc:'',d:{nome:'',tel:'',email:'',evento:'',cidade:'',uf:'MG',local:'',desc:'',info:''},data:'',hora:'',err:{},msg:'',prot:'',mes:HOJE.slice(0,7)});
let R=R0();
function novaReserva(o){const prot='FM-'+uid().slice(0,6).toUpperCase();S.reservas.unshift({id:uid(),prot,svc:o.svc,svcT:o.svcT||(RES().find(x=>x.slug===o.svc)||ALL().find(x=>x.slug===o.svc)).t,nome:o.nome,tel:o.tel,email:o.email||'',evento:o.evento,cidade:o.cidade,uf:o.uf,local:o.local||'',desc:o.desc||'',info:o.info||'',data:o.data,hora:o.hora||'',status:'pendente',nova:true,cliente:S.sessao||null,hi:null,hf:null,criado:agora(),origem:o.origem||'site',periodo:o.periodo||null,empresa:o.empresa||'',sug:null,msgCli:'',interna:''});salvar();return prot}
function wz(){const et=['Serviço','Seus dados','Data','Confirmação'];$('#stp').innerHTML=et.map((n,i)=>`<li class="${R.etapa>=i?'on':''}"><i></i><span>${n}</span></li>`).join('');
 if(R.etapa===2&&window.FM)FM.carregaMes(R.mes,()=>{if(R.etapa===2)wz()});
 if(R.etapa===1&&window.FM&&FM.perfil&&!R.d.nome){const p=FM.perfil;R.d.nome=p.nome||'';R.d.tel=p.telefone?mask(p.telefone):'';R.d.email=p.email||'';if(p.cidade)R.d.cidade=p.cidade;if(p.uf)R.d.uf=p.uf}
 const s=RES().find(x=>x.slug===R.svc),E=R.err,mk=marcPublico();let h='';
 if(R.etapa===0)h=`<h2 class="t h3">Escolha o <em>serviço</em></h2><p class="muted">Selecione a categoria que mais combina com o seu projeto.</p><div class="op">${RES().map(x=>`<button class="${x.slug===R.svc?'on':''}" data-pick="${x.slug}">${thumb(x)}<span><small>${x.n}</small><h4>${x.t}</h4><p>${x.d}</p></span></button>`).join('')}</div>`;
 if(R.etapa===1){const d=R.d,f=(k,l,ph,t='text',c='')=>`<label class="fl ${c}"><span>${l}</span><input class="in" name="${k}" type="${t}" value="${esc(d[k])}" placeholder="${ph}">${E[k]?`<span class="er">${E[k]}</span>`:''}</label>`;
  h=`<h2 class="t h3">Conte sobre o <em>projeto</em></h2><p class="muted">Campos com * são obrigatórios.</p><form id="fm" class="g2c" style="margin-top:28px" novalidate><label class="fl c2"><span>Serviço desejado *</span><select class="in" name="svc">${RES().map(x=>`<option value="${x.slug}" ${x.slug===R.svc?'selected':''}>${x.t}</option>`).join('')}</select></label>
  ${f('nome','Nome completo *','Seu nome')}${f('tel','Telefone / WhatsApp *','(35) 9 9999-9999','tel')}${f('email','E-mail (opcional)','voce@email.com','email')}${f('evento','Nome do evento ou projeto *','Ex.: Casamento Ana & Pedro')}${f('cidade','Cidade *','Cidade')}
  <label class="fl"><span>Estado *</span><select class="in" name="uf">${'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ').map(u=>`<option ${u===d.uf?'selected':''}>${u}</option>`).join('')}</select></label>
  ${f('local','Local do evento','Nome do espaço, endereço ou bairro','text','c2')}<label class="fl c2"><span>Descrição do trabalho</span><textarea class="in" rows="4" name="desc" placeholder="O que você imagina?">${esc(d.desc)}</textarea></label><label class="fl c2"><span>Informações adicionais</span><textarea class="in" rows="3" name="info">${esc(d.info)}</textarea></label>
  <div class="bar c2"><button type="button" class="btn b2" data-go="0">←</button><button class="btn b3">Escolher a data →</button></div></form>`}
 if(R.etapa===2)h=`<h2 class="t h3">Escolha a <em>data</em></h2><p class="muted">Datas riscadas já estão reservadas ou indisponíveis.</p><div class="cg"><div class="box">${cal(R.data,mk,{publico:true,base:R.mes})}<div class="lg"><span>■ Livre</span><span style="color:var(--azul2)">■ Selecionada</span><span><s style="text-decoration-color:#ef4444">15</s> Indisponível</span><span style="color:#fcd34d">• Alguns horários ocupados</span></div></div>
  <div style="display:grid;gap:16px;align-content:start"><div class="box"><p class="lb" style="font-size:.58rem">Data escolhida</p><p class="t" style="font-size:1.5rem;margin-top:10px;${R.data?'':'opacity:.3'}">${R.data?ext(R.data):'Nenhuma data'}</p>${R.data&&mk[R.data]?.pa?`<p style="color:#fcd34d;font-size:.88rem;margin:10px 0 0">Horários já reservados: ${mk[R.data].per}. Informe outro horário.</p>`:''}</div>
  <label class="fl"><span>Horário</span><input class="in" type="time" id="hora" value="${R.hora}"></label><div class="note">Sua solicitação <b style="color:#fff">não confirma a data automaticamente</b>. ${window.FM&&FM.user?'Ela fica salva na sua área do cliente, e o Luan responde sobre a disponibilidade.':'Você envia pelo WhatsApp no próximo passo, e o Luan responde sobre a disponibilidade. <a href="#conta" style="text-decoration:underline">Entre na sua conta</a> para acompanhar o status pelo site.'}</div></div></div>
  ${R.msg?`<div class="al e" style="margin-top:20px">${R.msg}</div>`:''}<div class="bar"><button class="btn b2" data-go="1">←</button><button class="btn b3" id="env" ${R.data?'':'disabled'}>Revisar e enviar →</button></div>`;
 if(R.etapa===3){const d=R.d;const msg=['Olá, Freitas Maker! Quero solicitar uma reserva pelo site.','',`Protocolo: ${R.prot}`,`Nome: ${d.nome}`,`Serviço: ${s?.t}`,`Data: ${curta(R.data)}${R.hora?' às '+R.hora:''}`,`Cidade: ${d.cidade} - ${d.uf}`,`Evento/Projeto: ${d.evento}`,d.local?`Local: ${d.local}`:'',d.desc?`Descrição: ${d.desc}`:'',d.info?`Informações adicionais: ${d.info}`:'','','Gostaria de conversar sobre a disponibilidade e contratação.'].filter((l,i,a)=>l!==''||a[i-1]!=='').join('\n');
  h=`<div style="text-align:center;max-width:640px;margin:0 auto"><div class="ok" style="width:80px;height:80px">✓</div>${R.salvo?'<h2 class="t h3" style="margin-top:30px">Solicitação <em>registrada!</em></h2><p class="muted" style="font-size:1.05rem;margin-top:22px">Sua solicitação foi salva e já aparece na sua área do cliente. A data ainda não está reservada: o Luan analisa e responde por lá. Se quiser, avise também pelo WhatsApp.</p>':'<h2 class="t h3" style="margin-top:30px">Falta só <em>um toque!</em></h2><p class="muted" style="font-size:1.05rem;margin-top:22px">Toque no botão abaixo para enviar sua solicitação pelo WhatsApp. Ela chega direto para o Luan, que responde sobre a disponibilidade e os próximos passos.</p>'}
  <div class="rsm"><p><span>Protocolo</span><b>${R.prot}</b></p><p><span>Serviço</span><span>${s?.t}</span></p><p><span>Data solicitada</span><span>${ext(R.data)}</span></p><p><span>Situação</span><span style="color:#fcd34d">${R.salvo?'Aguardando análise':'Envie pelo WhatsApp'}</span></p></div>
  <a class="btn bw" style="margin-top:34px;width:100%;max-width:380px" href="${wa(WA,msg)}" target="_blank" rel="noopener noreferrer">${R.salvo?'Avisar pelo WhatsApp':'Enviar pelo WhatsApp'}</a>${R.salvo?'<a class="btn b2" style="margin-top:10px;width:100%;max-width:380px" href="#conta">Acompanhar na minha área</a>':''}<button class="muted" style="margin-top:14px;text-decoration:underline;min-height:44px;display:block;width:100%" id="nova">Fazer outra solicitação</button></div>`}
 $('#wz').innerHTML=h}
$('#wz').addEventListener('click',e=>{const p=e.target.closest('[data-pick]');if(p){R.svc=p.dataset.pick;wz();setTimeout(()=>{R.etapa=1;wz();scrollTo(0,0)},220);return}
 const g=e.target.closest('[data-go]');if(g){if(R.etapa===1)ler();R.etapa=+g.dataset.go;R.msg='';wz();return}
 const mv=e.target.closest('[data-mv]');if(mv){R.mes=mover(R.mes,+mv.dataset.mv);wz();return}
 const d=e.target.closest('[data-dia]');if(d){R.data=d.dataset.dia;R.msg='';const hh=$('#hora');if(hh)R.hora=hh.value;wz();return}
 if(e.target.id==='nova'){R=R0();wz();scrollTo(0,0);return}
 if(e.target.id==='env'){R.hora=$('#hora').value;if(marcPublico()[R.data]?.x){R.msg='Esta data acabou de ficar indisponível. Por favor, escolha outra data.';R.data='';wz();return}
  R.salvo=false;R.prot='FM-'+uid().slice(0,6).toUpperCase();
  if(window.FM&&FM.user){e.target.disabled=true;e.target.textContent='Enviando…';const s=RES().find(x=>x.slug===R.svc);FM.criarReserva({servico:s?s.t:R.svc,evento:R.d.evento.trim(),cidade:R.d.cidade.trim(),uf:R.d.uf,local:R.d.local.trim(),descricao:R.d.desc.trim(),info:R.d.info.trim(),data:R.data,hora:R.hora}).then(p=>{R.prot=p;R.salvo=true;R.etapa=3;wz();scrollTo(0,0)}).catch(()=>{R.msg='Não foi possível salvar agora. Tente de novo ou envie pelo WhatsApp.';wz()});return}
  R.etapa=3;wz();scrollTo(0,0)}});
function ler(){const f=$('#fm');if(!f)return;R.svc=f.elements.svc.value;['nome','tel','email','evento','cidade','uf','local','desc','info'].forEach(k=>R.d[k]=f.elements[k].value)}
$('#wz').addEventListener('input',e=>{if(e.target.name==='tel')e.target.value=mask(e.target.value)});
$('#wz').addEventListener('submit',e=>{e.preventDefault();ler();const d=R.d,E={};if(d.nome.trim().length<3)E.nome='Informe seu nome completo.';if(d.tel.replace(/\D/g,'').length<10)E.tel='Informe um WhatsApp válido com DDD.';if(!d.evento.trim())E.evento='Dê um nome ao seu evento ou projeto.';if(!d.cidade.trim())E.cidade='Informe a cidade.';
 R.err=E;if(Object.keys(E).length){wz();return}R.etapa=2;wz();scrollTo(0,0)});

/* Área do cliente e painel: js/conta.js (Supabase) */
const CT={};function conta(){window.FM&&FM.conta()}function painel(){window.FM&&FM.painel()}

rota();
}
