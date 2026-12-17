/* Freitas Maker — área do cliente e painel do administrador (Supabase).
   A chave abaixo é a chave PÚBLICA do projeto: ela foi feita para ficar no site.
   Quem protege os dados são as regras de segurança (RLS) do banco. */
(function(){
'use strict';
var SUPABASE_URL='https://wzanbbetyuigganlcdgv.supabase.co';
var SUPABASE_KEY='sb_publishable_LjMQB2kYgqQEx8ElenFPwA_ol_mJ5C6';
var SITE='https://luanfreitasmobilemaker.github.io/freitas-maker-site/';
/* Mude para true depois de ativar o provedor no Supabase (Authentication > Sign In / Providers). */
var PROVEDORES={google:false,apple:false};

var sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
var FM=window.FM={user:null,perfil:null,pronto:false,ocupadas:[],meses:{}};

var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
var dataBR=function(d){if(!d)return'';var p=String(d).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]};
var diaMes=function(d){var p=String(d).slice(0,10).split('-');return '<b>'+(+p[2])+'</b><small>'+MES[+p[1]-1]+' '+p[0].slice(2)+'</small>'};
var quando=function(t){if(!t)return'';var d=new Date(t);return d.toLocaleDateString('pt-BR')+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})};
var soDig=function(t){return String(t||'').replace(/\D/g,'')};
var fone=function(t){var d=soDig(t);return d.length===11?'('+d.slice(0,2)+') '+d[2]+' '+d.slice(3,7)+'-'+d.slice(7):d.length===10?'('+d.slice(0,2)+') '+d.slice(2,6)+'-'+d.slice(6):esc(t)};
var mask=function(v){var d=soDig(v).slice(0,11);return d.length>10?'('+d.slice(0,2)+') '+d[2]+' '+d.slice(3,7)+'-'+d.slice(7):d.length>6?'('+d.slice(0,2)+') '+d.slice(2,6)+'-'+d.slice(6):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d};
var waLink=function(tel,msg){var d=soDig(tel);if(d.length<10)return'';if(d.length<=11)d='55'+d;return 'https://wa.me/'+d+(msg?'?text='+encodeURIComponent(msg):'')};
var UFS='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

var STATUS={pendente:'Aguardando análise',em_analise:'Em análise',necessita_contato:'Precisa de contato',confirmada:'Aprovada',recusada:'Recusada',concluida:'Concluída',cancelada:'Cancelada'};
var EXPL={pendente:'Recebemos sua solicitação. A data ainda não está reservada: o Luan vai analisar.',em_analise:'O Luan está analisando a sua solicitação. A data ainda não está reservada.',necessita_contato:'O Luan precisa falar com você antes de decidir. Veja a mensagem abaixo ou chame no WhatsApp.',confirmada:'Data aprovada e reservada para você.',recusada:'Infelizmente não será possível atender esta data. Fale com a Freitas Maker para combinar outra.',concluida:'Serviço realizado. Obrigado pela confiança!',cancelada:'Esta reserva foi cancelada.'};
var ETAPAS=[['recebido','Pedido recebido'],['orcamento_enviado','Orçamento enviado'],['pagamento_confirmado','Pagamento confirmado'],['em_producao','Em produção'],['finalizado','Produto finalizado'],['pronto_retirada','Pronto para retirada'],['enviado','Enviado'],['entregue','Entregue']];
var NETAPA={};ETAPAS.forEach(function(e){NETAPA[e[0]]=e[1]});NETAPA.cancelado='Cancelado';

var ERROS=[[/Invalid login credentials/i,'E-mail ou senha incorretos.'],[/Email not confirmed/i,'Você ainda não confirmou seu e-mail. Abra o e-mail que enviamos e toque no link de confirmação.'],[/User already registered/i,'Já existe uma conta com este e-mail. Use "Entrar" ou "Esqueci a senha".'],[/Password should be at least|password.*characters/i,'A senha precisa ter pelo menos 8 caracteres, com letras e números.'],[/rate limit|too many|security purposes/i,'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.'],[/should be different/i,'A nova senha precisa ser diferente da atual.'],[/row-level security|permission denied/i,'Você não tem permissão para fazer isso.'],[/Failed to fetch|NetworkError/i,'Sem conexão. Verifique a internet e tente de novo.']];
var traduz=function(e){var m=(e&&(e.message||e.error_description||e))||'';for(var i=0;i<ERROS.length;i++)if(ERROS[i][0].test(m))return ERROS[i][1];return 'Não foi possível concluir. Tente de novo em instantes.'};

/* ── estado ── */
var C={modo:'entrar',aba:'reservas',msg:'',err:'',carregando:false,reservas:null,pedidos:null};
var P={aba:'reservas',filtro:'abertas',msg:'',err:'',reservas:null,pedidos:null,bloqueios:null,clientes:null,aberta:null};

function paginaAtual(){var h=location.hash.slice(1);return h}
function redesenha(){var p=paginaAtual();if(p==='conta')FM.conta();else if(p==='painel')FM.painel();var ic=$('#ibc');if(ic)ic.classList.toggle('logado',!!FM.user)}

async function carregaPerfil(){
  if(!FM.user){FM.perfil=null;return}
  var r=await sb.from('perfis').select('id,email,nome,telefone,cidade,uf,admin').eq('id',FM.user.id).maybeSingle();
  FM.perfil=r.data||null;
}

sb.auth.onAuthStateChange(function(ev,session){
  setTimeout(async function(){
    var antes=FM.user&&FM.user.id;FM.user=session?session.user:null;
    if(ev==='PASSWORD_RECOVERY'){C.modo='nova_senha';if(location.hash!=='#conta')location.hash='#conta'}
    if((FM.user&&FM.user.id)!==antes){C.reservas=C.pedidos=null;P.reservas=P.pedidos=P.bloqueios=P.clientes=null}
    await carregaPerfil();FM.pronto=true;
    if(/[?&]code=/.test(location.search)){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
    redesenha();
  },0);
});

/* ── calendário público: datas ocupadas (sem dados de clientes) ── */
FM.carregaMes=function(mes,cb){
  if(FM.meses[mes])return;FM.meses[mes]=1;
  var a=+mes.slice(0,4),m=+mes.slice(5,7),fim=new Date(a,m,0).getDate();
  sb.rpc('datas_ocupadas',{inicio:mes+'-01',fim:mes+'-'+String(fim).padStart(2,'0')}).then(function(r){
    if(r.error){FM.meses[mes]=0;return}
    (r.data||[]).forEach(function(x){var d=x.data||x;if(FM.ocupadas.indexOf(d)<0)FM.ocupadas.push(d)});
    if(cb)cb();
  });
};

/* ── usados pelo site: reserva e pedido salvos no banco ── */
FM.criarReserva=async function(o){
  var r=await sb.from('reservas').insert({servico:o.servico,evento:o.evento,cidade:o.cidade,uf:o.uf,local:o.local||'',descricao:o.descricao||'',info:o.info||'',data:o.data,hora:o.hora||''}).select('protocolo').single();
  if(r.error)throw r.error;C.reservas=null;P.reservas=null;return r.data.protocolo;
};
FM.criarPedido=async function(o){
  var r=await sb.from('pedidos').insert({produto:o.produto,quantidade:o.quantidade||'',empresa:o.empresa||'',arte:o.arte||'',detalhes:o.detalhes||''}).select('codigo').single();
  if(r.error)throw r.error;C.pedidos=null;P.pedidos=null;return r.data.codigo;
};

/* ═════════ ÁREA DO CLIENTE ═════════ */
var social=function(){return '<div style="display:grid;gap:10px"><button type="button" class="btn b2" data-oauth="google">Continuar com Google</button><button type="button" class="btn b2" data-oauth="apple">Continuar com Apple</button></div><p class="muted" style="text-align:center;font-size:.78rem;margin:14px 0 0">ou com e-mail e senha</p>'};
var alerta=function(){return (C.err?'<div class="al e">'+esc(C.err)+'</div>':'')+(C.msg?'<div class="al o">'+esc(C.msg)+'</div>':'')};

FM.conta=function(){
  var el=$('#ct');if(!el)return;
  var voltar='<button type="button" class="vlt" data-volta="#inicio" aria-label="Voltar para a página anterior"><i>←</i>Voltar</button>';
  if(!FM.pronto){el.innerHTML=voltar+'<p class="muted">Carregando…</p>';return}
  if(C.modo==='nova_senha'){
    el.innerHTML='<div style="max-width:440px;margin:0 auto"><p class="lb">Área do cliente</p><h1 class="t" style="font-size:2rem;margin-top:14px">Crie uma <em>nova senha</em></h1><form id="fnova" class="box" style="display:grid;gap:14px;margin-top:24px" novalidate>'+alerta()+
    '<label class="fl"><span>Nova senha</span><input class="in" name="senha" type="password" autocomplete="new-password" minlength="8" required></label><label class="fl"><span>Repita a nova senha</span><input class="in" name="senha2" type="password" autocomplete="new-password" required></label><p class="muted" style="font-size:.78rem;margin:0">Pelo menos 8 caracteres, com letras e números.</p><button class="btn b3">Salvar nova senha</button></form></div>';
    return;
  }
  if(!FM.user){
    var cr=C.modo==='criar',es=C.modo==='esqueci';
    var tabs='<div class="tabs" style="margin-top:24px"><button type="button" class="'+(!cr&&!es?'on':'')+'" data-modo="entrar">Entrar</button><button type="button" class="'+(cr?'on':'')+'" data-modo="criar">Criar conta</button></div>';
    var form;
    if(es)form='<form id="fesq" class="box" style="display:grid;gap:14px;margin-top:20px" novalidate>'+alerta()+'<p class="muted" style="margin:0;font-size:.9rem">Digite o e-mail da sua conta. Enviamos um link para você criar uma nova senha.</p><label class="fl"><span>E-mail</span><input class="in" name="email" type="email" autocomplete="email" required></label><button class="btn b3">Enviar link</button><button type="button" class="lk" data-modo="entrar">Voltar para entrar</button></form>';
    else if(cr)form='<form id="fcriar" class="box" style="display:grid;gap:14px;margin-top:20px" novalidate>'+alerta()+social()+'<label class="fl"><span>Nome completo</span><input class="in" name="nome" autocomplete="name" maxlength="120" required></label><label class="fl"><span>WhatsApp</span><input class="in" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="(35) 9 9999-9999" required></label><label class="fl"><span>E-mail</span><input class="in" name="email" type="email" autocomplete="email" required></label><label class="fl"><span>Senha</span><input class="in" name="senha" type="password" autocomplete="new-password" minlength="8" required></label><label class="fl"><span>Repita a senha</span><input class="in" name="senha2" type="password" autocomplete="new-password" required></label><p class="muted" style="font-size:.78rem;margin:0">A senha precisa ter pelo menos 8 caracteres, com letras e números.</p><button class="btn b3">Criar minha conta</button></form>';
    else form='<form id="fentrar" class="box" style="display:grid;gap:14px;margin-top:20px" novalidate>'+alerta()+social()+'<label class="fl"><span>E-mail</span><input class="in" name="email" type="email" autocomplete="email" required></label><label class="fl"><span>Senha</span><input class="in" name="senha" type="password" autocomplete="current-password" required></label><button class="btn b3">Entrar</button><button type="button" class="lk" data-modo="esqueci">Esqueci a senha</button></form>';
    el.innerHTML=voltar+'<div style="max-width:440px;margin:0 auto"><img src="img/logo.png" alt="Freitas Maker" style="height:48px;margin:0 auto"><p class="lb" style="justify-content:center;margin-top:26px">Área do cliente</p><h1 class="t" style="text-align:center;font-size:2rem;margin-top:14px">'+(cr?'Crie sua <em>conta</em>':es?'Recuperar <em>senha</em>':'Entrar na <em>sua conta</em>')+'</h1><p class="muted" style="text-align:center;font-size:.9rem">Acompanhe suas reservas e pedidos da Freitas Maker.</p>'+(es?'':tabs)+form+'</div>';
    return;
  }
  var pf=FM.perfil||{},nome=(pf.nome||'').split(' ')[0]||'cliente';
  var abas=[['reservas','Minhas reservas'],['pedidos','Meus pedidos'],['dados','Meus dados']];
  var h=voltar+'<p class="lb">Área do cliente</p><h1 class="t" style="font-size:clamp(2rem,8vw,3.2rem);margin-top:14px">Olá, <em>'+esc(nome)+'</em></h1>'+
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px"><a class="btn b3 sm" href="#reservas">Reservar uma data</a><a class="btn b2 sm" href="#loja">Loja</a>'+(pf.admin?'<a class="btn b1 sm" href="#painel">Abrir painel</a>':'')+'<button type="button" class="btn b2 sm" data-sair="1">Sair</button></div>'+
    '<div class="tabs" style="margin-top:28px">'+abas.map(function(a){return '<button type="button" class="'+(C.aba===a[0]?'on':'')+'" data-aba="'+a[0]+'">'+a[1]+'</button>'}).join('')+'</div><div style="margin-top:22px">'+alerta();
  if(C.aba==='reservas'){
    if(!C.reservas){h+='<p class="muted">Carregando…</p>';carregaCliente('reservas')}
    else if(!C.reservas.length)h+='<div class="box"><p style="margin:0">Você ainda não tem reservas.</p><a class="btn b3 sm" style="margin-top:14px" href="#reservas">Reservar uma data</a></div>';
    else h+=C.reservas.map(function(r){return '<div class="li" style="align-items:flex-start"><div class="dt">'+diaMes(r.data)+'</div><div style="flex:1;min-width:0"><p style="margin:0;font-weight:700">'+esc(r.servico)+' · '+esc(r.evento)+'</p><p class="muted" style="margin:4px 0 0;font-size:.82rem">'+esc(r.cidade)+' - '+esc(r.uf)+(r.hora?' · '+esc(r.hora):'')+' · Protocolo '+esc(r.protocolo)+'</p><p style="margin:10px 0 0"><span class="st s-'+esc(r.status)+'">'+esc(STATUS[r.status]||r.status)+'</span></p><p class="muted" style="margin:8px 0 0;font-size:.85rem">'+esc(EXPL[r.status]||'')+'</p>'+(r.resposta?'<div class="note" style="margin-top:10px"><b style="color:#fff">Mensagem da Freitas Maker:</b> '+esc(r.resposta)+'</div>':'')+'</div></div>'}).join('');
  }
  if(C.aba==='pedidos'){
    if(!C.pedidos){h+='<p class="muted">Carregando…</p>';carregaCliente('pedidos')}
    else if(!C.pedidos.length)h+='<div class="box"><p style="margin:0">Você ainda não tem pedidos.</p><a class="btn b3 sm" style="margin-top:14px" href="#loja">Ver a loja</a></div>';
    else h+=C.pedidos.map(function(p){return '<div class="ped"><div class="tp"><div style="flex:1;min-width:0"><p style="margin:0;font-weight:700">'+esc(p.produto)+'</p><p class="muted" style="margin:4px 0 0;font-size:.82rem">'+esc(p.codigo)+(p.quantidade?' · Qtd. '+esc(p.quantidade):'')+' · '+dataBR(p.criado_em)+'</p></div><span class="st s-'+esc(p.etapa)+'">'+esc(NETAPA[p.etapa]||p.etapa)+'</span></div><div class="bd"><div>'+linhaTempo(p)+'</div><div>'+(p.observacao?'<div class="note"><b style="color:#fff">Recado da Freitas Maker:</b> '+esc(p.observacao)+'</div>':'<p class="muted" style="font-size:.85rem;margin:0">Você acompanha aqui cada etapa do seu pedido.</p>')+(p.detalhes?'<p class="muted" style="font-size:.82rem;margin-top:12px">Seu pedido: '+esc(p.detalhes)+'</p>':'')+'</div></div></div>'}).join('');
  }
  if(C.aba==='dados'){
    h+='<form id="fdados" class="box g2c" novalidate><label class="fl c2"><span>E-mail</span><input class="in" value="'+esc(FM.user.email)+'" disabled></label><label class="fl c2"><span>Nome completo</span><input class="in" name="nome" maxlength="120" value="'+esc(pf.nome)+'"></label><label class="fl"><span>WhatsApp</span><input class="in" name="tel" type="tel" inputmode="tel" value="'+esc(mask(pf.telefone))+'"></label><label class="fl"><span>Cidade</span><input class="in" name="cidade" maxlength="80" value="'+esc(pf.cidade)+'"></label><label class="fl"><span>Estado</span><select class="in" name="uf"><option value=""></option>'+UFS.map(function(u){return '<option'+(u===pf.uf?' selected':'')+'>'+u+'</option>'}).join('')+'</select></label><div class="c2"><button class="btn b3">Salvar meus dados</button></div></form>'+
    '<form id="fsenha" class="box" style="display:grid;gap:14px;margin-top:16px" novalidate><p class="t" style="font-size:1.1rem">Trocar senha</p><label class="fl"><span>Nova senha</span><input class="in" name="senha" type="password" autocomplete="new-password"></label><label class="fl"><span>Repita a nova senha</span><input class="in" name="senha2" type="password" autocomplete="new-password"></label><button class="btn b2">Trocar senha</button></form>';
  }
  el.innerHTML=h+'</div>';
};
function linhaTempo(p){
  if(p.etapa==='cancelado')return '<p class="al i">Pedido cancelado.</p>';
  var at=ETAPAS.findIndex(function(e){return e[0]===p.etapa});
  return '<ol class="tl">'+ETAPAS.map(function(e,i){return '<li class="'+(i<at?'f':i===at?'a':'')+'"><i>'+(i<at?'✓':i+1)+'</i><span><b>'+e[1]+'</b>'+(i===at?'<small style="color:var(--azul2)">Etapa atual · '+quando(p.atualizado_em)+'</small>':'')+'</span></li>'}).join('')+'</ol>';
}
async function carregaCliente(qual){
  if(C.carregando)return;C.carregando=true;
  try{
    if(qual==='reservas'){var r=await sb.from('reservas').select('*').eq('cliente',FM.user.id).order('data',{ascending:false});if(r.error)throw r.error;C.reservas=r.data}
    else{var p=await sb.from('pedidos').select('*').eq('cliente',FM.user.id).order('criado_em',{ascending:false});if(p.error)throw p.error;C.pedidos=p.data}
  }catch(e){C.err=traduz(e);if(qual==='reservas')C.reservas=[];else C.pedidos=[]}
  C.carregando=false;FM.conta();
}

var ct=$('#ct');
if(ct){
ct.addEventListener('click',async function(e){
  var t=e.target.closest('button,a');if(!t)return;
  if(t.dataset.modo){C.modo=t.dataset.modo;C.err=C.msg='';FM.conta();return}
  if(t.dataset.aba){C.aba=t.dataset.aba;C.err=C.msg='';FM.conta();return}
  if(t.dataset.sair){await sb.auth.signOut();C.aba='reservas';C.msg='Você saiu da sua conta.';C.err='';FM.user=null;FM.perfil=null;FM.conta();return}
  if(t.dataset.oauth){
    var pv=t.dataset.oauth;
    if(!PROVEDORES[pv]){C.err='O acesso com '+(pv==='google'?'Google':'Apple')+' será liberado em breve. Por enquanto, use e-mail e senha.';C.msg='';FM.conta();return}
    var o=await sb.auth.signInWithOAuth({provider:pv,options:{redirectTo:SITE+'#conta'}});if(o.error){C.err=traduz(o.error);FM.conta()}
  }
});
ct.addEventListener('input',function(e){if(e.target.name==='tel')e.target.value=mask(e.target.value)});
ct.addEventListener('submit',async function(e){
  e.preventDefault();var f=e.target,v=function(n){return (f.elements[n]&&f.elements[n].value||'').trim()};
  var btn=f.querySelector('button.b3,button.b2:not([type=button])');if(btn){btn.disabled=true}
  C.err=C.msg='';
  try{
    if(f.id==='fentrar'){
      if(!v('email')||!f.elements.senha.value)throw 'Preencha e-mail e senha.';
      var r=await sb.auth.signInWithPassword({email:v('email'),password:f.elements.senha.value});if(r.error)throw r.error;
    }
    if(f.id==='fcriar'){
      var s=f.elements.senha.value;
      if(v('nome').length<3)throw 'Informe seu nome completo.';
      if(soDig(v('tel')).length<10)throw 'Informe um WhatsApp válido com DDD.';
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))throw 'Informe um e-mail válido.';
      if(s.length<8||!/[A-Za-z]/.test(s)||!/\d/.test(s))throw 'A senha precisa ter pelo menos 8 caracteres, com letras e números.';
      if(s!==f.elements.senha2.value)throw 'As duas senhas não são iguais.';
      var c=await sb.auth.signUp({email:v('email'),password:s,options:{emailRedirectTo:SITE+'#conta',data:{nome:v('nome'),telefone:soDig(v('tel'))}}});
      if(c.error)throw c.error;
      if(!c.data.session){C.modo='entrar';C.msg='Quase lá! Enviamos um link de confirmação para '+v('email')+'. Abra o e-mail (veja também o spam) e toque no link para ativar sua conta.'}
    }
    if(f.id==='fesq'){
      if(!v('email'))throw 'Informe seu e-mail.';
      var q=await sb.auth.resetPasswordForEmail(v('email'),{redirectTo:SITE+'#conta'});if(q.error)throw q.error;
      C.modo='entrar';C.msg='Se existir uma conta com este e-mail, enviamos um link para criar uma nova senha.';
    }
    if(f.id==='fnova'||f.id==='fsenha'){
      var n=f.elements.senha.value;
      if(n.length<8||!/[A-Za-z]/.test(n)||!/\d/.test(n))throw 'A senha precisa ter pelo menos 8 caracteres, com letras e números.';
      if(n!==f.elements.senha2.value)throw 'As duas senhas não são iguais.';
      var u=await sb.auth.updateUser({password:n});if(u.error)throw u.error;
      C.modo='entrar';C.msg='Senha alterada com sucesso.';
    }
    if(f.id==='fdados'){
      if(v('nome').length<3)throw 'Informe seu nome completo.';
      var d=await sb.from('perfis').update({nome:v('nome'),telefone:soDig(v('tel')),cidade:v('cidade'),uf:v('uf')}).eq('id',FM.user.id);if(d.error)throw d.error;
      await carregaPerfil();C.msg='Seus dados foram salvos.';
    }
  }catch(err){C.err=typeof err==='string'?err:traduz(err)}
  FM.conta();
});
}

/* ═════════ PAINEL DO ADMINISTRADOR ═════════ */
var palerta=function(){return (P.err?'<div class="al e">'+esc(P.err)+'</div>':'')+(P.msg?'<div class="al o">'+esc(P.msg)+'</div>':'')};
FM.painel=function(){
  var el=$('#pn');if(!el)return;
  var topo='<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><a href="#inicio"><img src="img/logo.png" alt="Freitas Maker" style="height:36px"></a><div style="display:flex;gap:8px"><a class="btn b2 sm" href="#inicio">Ver o site</a><a class="btn b2 sm" href="#conta">Minha conta</a></div></div>';
  if(!FM.pronto){el.innerHTML=topo+'<p class="muted" style="margin-top:30px">Carregando…</p>';return}
  if(!FM.user){el.innerHTML=topo+'<div class="box" style="max-width:440px;margin:40px auto 0;text-align:center"><p class="t" style="font-size:1.4rem">Painel da Freitas Maker</p><p class="muted">Entre com a conta de administrador para continuar.</p><a class="btn b3" href="#conta">Entrar</a></div>';return}
  if(!FM.perfil||!FM.perfil.admin){el.innerHTML=topo+'<div class="box" style="max-width:440px;margin:40px auto 0;text-align:center"><p class="t" style="font-size:1.4rem">Acesso restrito</p><p class="muted">Esta área é só para a administração da Freitas Maker.</p><a class="btn b3" href="#conta">Ir para minha conta</a></div>';return}
  var abas=[['reservas','Reservas'],['pedidos','Pedidos'],['bloqueios','Datas bloqueadas'],['clientes','Clientes']];
  var h=topo+'<h1 class="t" style="margin-top:28px">Painel</h1><div class="tabs" style="margin-top:20px">'+abas.map(function(a){return '<button type="button" class="'+(P.aba===a[0]?'on':'')+'" data-paba="'+a[0]+'">'+a[1]+'</button>'}).join('')+'</div><div style="margin-top:20px">'+palerta();
  if(P.aba==='reservas'){
    if(!P.reservas){h+='<p class="muted">Carregando…</p>';carregaPainel('reservas')}
    else{
      var F=[['abertas','Para analisar'],['confirmada','Aprovadas'],['todas','Todas']];
      h+='<div class="pills">'+F.map(function(x){return '<button type="button" class="'+(P.filtro===x[0]?'on':'')+'" data-filtro="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>';
      var l=P.reservas.filter(function(r){return P.filtro==='todas'?true:P.filtro==='abertas'?['pendente','em_analise','necessita_contato'].indexOf(r.status)>=0:r.status===P.filtro});
      if(!l.length)h+='<p class="muted">Nenhuma reserva aqui.</p>';
      h+=l.map(function(r){var c=r.perfis||{},ab=P.aberta==='r'+r.id;
        return '<div class="ped"><button type="button" class="tp" data-abre="r'+r.id+'"><div class="dt" style="width:52px;text-align:center">'+diaMes(r.data).replace('<b>','<b style="display:block;font:800 1.4rem/1 Archivo">').replace('<small>','<small style="display:block;font-size:.56rem;opacity:.5">')+'</div><div style="flex:1;min-width:0"><p style="margin:0;font-weight:700">'+esc(r.servico)+' · '+esc(r.evento)+'</p><p class="muted" style="margin:4px 0 0;font-size:.82rem">'+esc(c.nome||'Cliente')+' · '+esc(r.cidade)+'-'+esc(r.uf)+'</p></div><span class="st s-'+esc(r.status)+'">'+esc(STATUS[r.status]||r.status)+'</span></button>'+
        (ab?'<div class="ex" style="border-top:1px solid rgba(255,255,255,.1);padding:16px"><dl class="dd"><div><dt>Cliente</dt><dd>'+esc(c.nome)+' · '+esc(c.email)+'</dd></div><div><dt>WhatsApp</dt><dd>'+fone(c.telefone)+'</dd></div><div><dt>Data e horário</dt><dd>'+dataBR(r.data)+(r.hora?' às '+esc(r.hora):'')+'</dd></div><div><dt>Local</dt><dd>'+esc(r.local||'—')+'</dd></div><div><dt>Descrição</dt><dd>'+esc(r.descricao||'—')+'</dd></div><div><dt>Informações adicionais</dt><dd>'+esc(r.info||'—')+'</dd></div><div><dt>Protocolo</dt><dd>'+esc(r.protocolo)+' · recebida em '+quando(r.criado_em)+'</dd></div></dl>'+
        '<div class="ac"><button type="button" class="btn b3 sm" data-rst="confirmada" data-id="'+r.id+'">Aprovar</button><button type="button" class="btn b2 sm" data-rst="em_analise" data-id="'+r.id+'">Em análise</button><button type="button" class="btn b2 sm" data-rst="necessita_contato" data-id="'+r.id+'">Precisa de contato</button><button type="button" class="btn b2 sm" data-rst="recusada" data-id="'+r.id+'">Recusar</button><button type="button" class="btn b2 sm" data-rst="concluida" data-id="'+r.id+'">Concluída</button></div>'+
        '<label class="fl" style="margin-top:14px"><span>Mensagem para o cliente</span><textarea class="in" rows="3" id="resp'+r.id+'" maxlength="1000">'+esc(r.resposta)+'</textarea></label><div class="ac"><button type="button" class="btn b1 sm" data-resp="'+r.id+'">Salvar mensagem</button>'+(waLink(c.telefone)?'<a class="btn bw sm" target="_blank" rel="noopener noreferrer" href="'+esc(waLink(c.telefone,'Olá, '+(c.nome||'')+'! Aqui é a Freitas Maker, sobre a sua reserva '+r.protocolo+' para '+dataBR(r.data)+'.'))+'">WhatsApp do cliente</a>':'')+'</div></div>':'')+'</div>'}).join('');
    }
  }
  if(P.aba==='pedidos'){
    if(!P.pedidos){h+='<p class="muted">Carregando…</p>';carregaPainel('pedidos')}
    else if(!P.pedidos.length)h+='<p class="muted">Nenhum pedido ainda.</p>';
    else h+=P.pedidos.map(function(p){var c=p.perfis||{},ab=P.aberta==='p'+p.id;
      return '<div class="ped"><button type="button" class="tp" data-abre="p'+p.id+'"><div style="flex:1;min-width:0"><p style="margin:0;font-weight:700">'+esc(p.produto)+'</p><p class="muted" style="margin:4px 0 0;font-size:.82rem">'+esc(p.codigo)+' · '+esc(c.nome||'Cliente')+' · '+dataBR(p.criado_em)+'</p></div><span class="st s-'+esc(p.etapa)+'">'+esc(NETAPA[p.etapa]||p.etapa)+'</span></button>'+
      (ab?'<div class="ex" style="border-top:1px solid rgba(255,255,255,.1);padding:16px"><dl class="dd"><div><dt>Cliente</dt><dd>'+esc(c.nome)+' · '+esc(c.email)+' · '+fone(c.telefone)+'</dd></div><div><dt>Quantidade</dt><dd>'+esc(p.quantidade||'—')+'</dd></div><div><dt>Empresa / marca</dt><dd>'+esc(p.empresa||'—')+'</dd></div><div><dt>Logo / arte</dt><dd>'+esc(p.arte||'—')+'</dd></div><div><dt>Detalhes</dt><dd>'+esc(p.detalhes||'—')+'</dd></div></dl>'+
      '<label class="fl" style="margin-top:14px"><span>Etapa</span><select class="in" id="etp'+p.id+'">'+ETAPAS.concat([['cancelado','Cancelado']]).map(function(e){return '<option value="'+e[0]+'"'+(e[0]===p.etapa?' selected':'')+'>'+e[1]+'</option>'}).join('')+'</select></label><label class="fl" style="margin-top:12px"><span>Recado para o cliente</span><textarea class="in" rows="3" id="obs'+p.id+'" maxlength="1000">'+esc(p.observacao)+'</textarea></label><div class="ac"><button type="button" class="btn b3 sm" data-ped="'+p.id+'">Salvar pedido</button>'+(waLink(c.telefone)?'<a class="btn bw sm" target="_blank" rel="noopener noreferrer" href="'+esc(waLink(c.telefone,'Olá, '+(c.nome||'')+'! Aqui é a Freitas Maker, sobre o seu pedido '+p.codigo+'.'))+'">WhatsApp do cliente</a>':'')+'</div></div>':'')+'</div>'}).join('');
  }
  if(P.aba==='bloqueios'){
    if(!P.bloqueios){h+='<p class="muted">Carregando…</p>';carregaPainel('bloqueios')}
    else{
      h+='<form id="fbloq" class="box g2c" novalidate><label class="fl"><span>Data</span><input class="in" type="date" name="data" required></label><label class="fl"><span>Motivo (só você vê)</span><input class="in" name="motivo" maxlength="200" placeholder="Folga, evento particular..."></label><div class="c2"><button class="btn b3">Bloquear esta data</button></div></form><p class="muted" style="font-size:.85rem">Datas bloqueadas e reservas aprovadas aparecem riscadas no calendário do site.</p>';
      h+=P.bloqueios.length?P.bloqueios.map(function(b){return '<div class="li"><div class="dt">'+diaMes(b.data)+'</div><div style="flex:1">'+esc(b.motivo||'Sem motivo')+'</div><button type="button" class="btn b2 sm" data-desbloq="'+esc(b.data)+'">Liberar</button></div>'}).join(''):'<p class="muted">Nenhuma data bloqueada.</p>';
    }
  }
  if(P.aba==='clientes'){
    if(!P.clientes){h+='<p class="muted">Carregando…</p>';carregaPainel('clientes')}
    else h+=(P.clientes.length?P.clientes.map(function(c){return '<div class="li" style="flex-wrap:wrap"><div style="flex:1;min-width:200px"><p style="margin:0;font-weight:700">'+esc(c.nome||'Sem nome')+(c.admin?' <span class="st s-confirmada">Admin</span>':'')+'</p><p class="muted" style="margin:4px 0 0;font-size:.82rem">'+esc(c.email)+' · '+fone(c.telefone)+(c.cidade?' · '+esc(c.cidade)+'-'+esc(c.uf):'')+'</p><p class="muted" style="margin:4px 0 0;font-size:.75rem">Cliente desde '+dataBR(c.criado_em)+'</p></div>'+(waLink(c.telefone)?'<a class="btn bw sm" target="_blank" rel="noopener noreferrer" href="'+esc(waLink(c.telefone))+'">WhatsApp</a>':'')+'</div>'}).join(''):'<p class="muted">Nenhum cliente ainda.</p>');
  }
  el.innerHTML=h+'</div>';
};
var carregandoP={};
async function carregaPainel(q){
  if(carregandoP[q])return;carregandoP[q]=1;
  try{
    var r;
    if(q==='reservas')r=await sb.from('reservas').select('*, perfis(nome,email,telefone)').order('data',{ascending:true});
    if(q==='pedidos')r=await sb.from('pedidos').select('*, perfis(nome,email,telefone)').order('criado_em',{ascending:false});
    if(q==='bloqueios')r=await sb.from('bloqueios').select('*').order('data',{ascending:true});
    if(q==='clientes')r=await sb.from('perfis').select('*').order('criado_em',{ascending:false});
    if(r.error)throw r.error;P[q]=r.data;
  }catch(e){P.err=traduz(e);P[q]=[]}
  carregandoP[q]=0;FM.painel();
}
async function feito(q,msg,err){if(err){P.err=traduz(err);P.msg=''}else{P.msg=msg;P.err='';P[q]=null;FM.ocupadas=[];FM.meses={}}FM.painel()}

var pn=$('#pn');
if(pn){
pn.addEventListener('click',async function(e){
  var t=e.target.closest('button');if(!t)return;var D=t.dataset;
  if(D.paba){P.aba=D.paba;P.msg=P.err='';P.aberta=null;FM.painel();return}
  if(D.filtro){P.filtro=D.filtro;FM.painel();return}
  if(D.abre){P.aberta=P.aberta===D.abre?null:D.abre;P.msg=P.err='';FM.painel();return}
  t.disabled=true;
  if(D.rst){var r=await sb.from('reservas').update({status:D.rst}).eq('id',+D.id);return feito('reservas','Reserva atualizada: '+STATUS[D.rst]+'. O cliente já vê a mudança.',r.error)}
  if(D.resp){var m=document.getElementById('resp'+D.resp).value.trim().slice(0,1000);var s=await sb.from('reservas').update({resposta:m}).eq('id',+D.resp);return feito('reservas','Mensagem salva. O cliente vê na área dele.',s.error)}
  if(D.ped){var et=document.getElementById('etp'+D.ped).value,ob=document.getElementById('obs'+D.ped).value.trim().slice(0,1000);var u=await sb.from('pedidos').update({etapa:et,observacao:ob}).eq('id',+D.ped);return feito('pedidos','Pedido atualizado. O cliente já vê a nova etapa.',u.error)}
  if(D.desbloq){var x=await sb.from('bloqueios').delete().eq('data',D.desbloq);return feito('bloqueios','Data liberada.',x.error)}
});
pn.addEventListener('submit',async function(e){
  e.preventDefault();var f=e.target;
  if(f.id==='fbloq'){var d=f.elements.data.value;if(!d){P.err='Escolha a data.';return FM.painel()}var r=await sb.from('bloqueios').upsert({data:d,motivo:f.elements.motivo.value.trim().slice(0,200)});return feito('bloqueios','Data bloqueada.',r.error)}
});
}

addEventListener('hashchange',function(){if(C.modo!=='nova_senha'){C.err='';C.msg=''}P.err='';P.msg=''});
})();
