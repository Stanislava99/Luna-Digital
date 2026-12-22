// Luna demo kit: availability calendar, guest picker, price summary, SR/EN switch, solid nav, scroll reveal.
// Usage and the markup ids it looks for: see README.md in this folder.
function LunaKit(c){
var L='sr',DAY=864e5,$=function(id){return document.getElementById(id)};
function D(y,m,d){return new Date(y,m,d)}
function key(d){return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function set(id,v){var el=$(id);if(el)el.textContent=v}
var now=new Date(),today=D(now.getFullYear(),now.getMonth(),now.getDate());

// default stay from config, or two weeks from today once that date has passed
var A=D(c.start[0],c.start[1],c.start[2]),B=D(c.start[0],c.start[1],c.start[2]+c.nights);
if(A<=today){A=D(today.getFullYear(),today.getMonth(),today.getDate()+14);B=D(A.getFullYear(),A.getMonth(),A.getDate()+c.nights)}
var U=c.units,ids=Object.keys(U);
var S={unit:ids[0],a:A,b:B,ad:2,ch:0};
var MAXG=c.maxGuests,MAXCH=c.maxCh==null?4:c.maxCh,BUSY=c.busy||[.38,.16];
function wknd(d){var w=d.getDay();return w===5||w===6}
function price(u,d){var p=U[u].p;return typeof p==='number'?p:(wknd(d)?p[1]:p[0])}

// deterministic "booked" days, keeping the default stay free
function booked(u,d){
  if(d<today)return true;
  var k=key(d);if(k>=key(A)&&k<key(B))return false;
  var x=Math.sin(k*U[u].seed)*10000;x=x-Math.floor(x);
  return x<(wknd(d)?BUSY[0]:BUSY[1]);
}
var TX={
  sr:{wk:['Pon','Uto','Sre','Čet','Pet','Sub','Ned'],loc:'sr-Latn-RS',
      nights:function(n){return n+(n===1?' noć':n<5?' noći':' noćenja')},
      ad:function(n){return n+(n===1?' odrasla osoba':n<5?' odrasle':' odraslih')},
      ch:function(n){return n+(n===1?' dete':' dece')},
      pick:'Izaberite datume',pickA:'Izaberite dan dolaska',pickB:'Izaberite dan odlaska',add:'Dodaj datum',
      wd:'radni dan',we:'vikend',extra:'Wi‑Fi i parking',incl:'uključeno',comm:'Provizija platforme',tot:'Ukupno',
      save:function(v){return 'Preko Bookinga ili Airbnb-a bi oko €'+v+' otišlo na proviziju. Ovde ceo iznos ostaje vama.'},
      empty:'Izaberite datume dolaska i odlaska da vidite cenu.',over:function(m){return 'Ovaj smeštaj prima najviše '+m+' osoba.'}},
  en:{wk:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],loc:'en-GB',
      nights:function(n){return n+(n===1?' night':' nights')},
      ad:function(n){return n+(n===1?' adult':' adults')},
      ch:function(n){return n+(n===1?' child':' children')},
      pick:'Select dates',pickA:'Select check-in date',pickB:'Select check-out date',add:'Add date',
      wd:'weeknight',we:'weekend',extra:'Wi‑Fi and parking',incl:'included',comm:'Platform commission',tot:'Total',
      save:function(v){return 'Through Booking or Airbnb, about €'+v+' would go to commission. Here the full amount stays with you.'},
      empty:'Choose check-in and check-out dates to see the price.',over:function(m){return 'This stay takes up to '+m+' guests.'}}
};
if(c.text)['sr','en'].forEach(function(l){Object.assign(TX[l],c.text[l])});
function T(){return TX[L]}
// optional text.date(d,o)/text.month(d): for languages the browser has no date names for (e.g. Macedonian)
function fmt(d,o){o=o||{weekday:'short',day:'numeric',month:'short'};return d?(T().date?T().date(d,o):d.toLocaleDateString(T().loc,o)):T().add}
function nights(){return S.a&&S.b?Math.round((S.b-S.a)/DAY):0}

// ---------- calendar ----------
function Cal(el,count){
  this.el=el;this.count=count;
  var base=S.a||today;this.view=D(base.getFullYear(),base.getMonth(),1);
  var self=this;
  el.addEventListener('click',function(e){
    var nb=e.target.closest('[data-nav]');
    if(nb){self.view=D(self.view.getFullYear(),self.view.getMonth()+(+nb.dataset.nav),1);self.render();return}
    var c=e.target.closest('.n[data-k]');if(!c)return;
    var p=c.dataset.k.split('-');pick(D(+p[0],+p[1],+p[2]));
  });
}
Cal.prototype.render=function(){
  var t=T(),h='',minView=D(today.getFullYear(),today.getMonth(),1);
  h+='<div class="cal-top"><button class="nav-b" data-nav="-1" '+(this.view<=minView?'disabled':'')+' aria-label="prev">‹</button><button class="nav-b" data-nav="1" aria-label="next">›</button></div><div class="months">';
  for(var i=0;i<this.count;i++){
    var m=D(this.view.getFullYear(),this.view.getMonth()+i,1);
    h+='<div class="mo"><h4>'+(t.month?t.month(m):m.toLocaleDateString(t.loc,{month:'long',year:'numeric'}))+'</h4><div class="wk">'+t.wk.map(function(w){return '<div>'+w+'</div>'}).join('')+'</div><div class="days">';
    var lead=(m.getDay()+6)%7;for(var j=0;j<lead;j++)h+='<div class="day e"></div>';
    var dim=D(m.getFullYear(),m.getMonth()+1,0).getDate();
    for(var d=1;d<=dim;d++){
      var dt=D(m.getFullYear(),m.getMonth(),d),k=key(dt),cls='day';
      var off=booked(S.unit,dt);
      var isA=S.a&&k===key(S.a),isB=S.b&&k===key(S.b);
      if(isA){cls+=' a';if(S.b)cls+=' has-b'}
      else if(isB)cls+=' b';
      else if(S.a&&S.b&&dt>S.a&&dt<S.b)cls+=' in';
      if(off&&!isA&&!isB)cls+=' off';
      h+='<div class="'+cls+'"><div class="n"'+(off&&!isB?'':' data-k="'+dt.getFullYear()+'-'+dt.getMonth()+'-'+d+'"')+'><b>'+d+'</b><small>€'+price(S.unit,dt)+'</small></div></div>';
    }
    h+='</div></div>';
  }
  this.el.innerHTML=h+'</div>';
};
var calS=$('calS')&&new Cal($('calS'),2);
var calM=$('calM')&&new Cal($('calM'),2);
var calP=$('calP')&&new Cal($('calP'),1); // optional one-month calendar, e.g. beside a photo gallery

function rangeFree(a,b){for(var d=a;d<b;d=D(d.getFullYear(),d.getMonth(),d.getDate()+1)){if(booked(S.unit,d))return false}return true}
function pick(d){
  if(!S.a||S.b||d<=S.a){S.a=d;S.b=null}
  else if(rangeFree(S.a,d)){S.b=d}
  else{S.a=d;S.b=null}
  all();
}

// ---------- units (optional .seg buttons with data-u) ----------
function setUnit(u){
  S.unit=u;document.querySelectorAll('.seg button').forEach(function(x){x.classList.toggle('on',x.dataset.u===u)});
  if(S.a&&S.b&&!rangeFree(S.a,S.b)){S.b=null}
}
document.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){setUnit(b.dataset.u);all()})});

// ---------- guests ----------
var gpop=$('gpop'),gBtn=$('gBtn');
function closeG(){if(gpop){gpop.classList.remove('on');gBtn.classList.remove('act')}}
if(gpop){
  gBtn.addEventListener('click',function(e){e.stopPropagation();gpop.classList.toggle('on');gBtn.classList.toggle('act')});
  gpop.addEventListener('click',function(e){
    e.stopPropagation();
    var b=e.target.closest('[data-k]');if(!b||b.disabled)return;
    var k=b.dataset.k,s=+b.dataset.s;
    if(k==='ad')S.ad=Math.min(MAXG,Math.max(1,S.ad+s));else S.ch=Math.min(MAXCH,Math.max(0,S.ch+s));
    // autoUnit: move to the first unit big enough for the party
    if(c.autoUnit&&S.ad+S.ch>U[S.unit].max){var fit=ids.filter(function(u){return U[u].max>=S.ad+S.ch})[0];if(fit)setUnit(fit)}
    all();
  });
  $('gDone').addEventListener('click',closeG);
  document.addEventListener('click',closeG);
}

// ---------- date modal ----------
var modal=$('dModal');
if(modal){
  document.querySelectorAll('[data-open="dates"]').forEach(function(b){b.addEventListener('click',function(e){
    e.stopPropagation();calM.view=D((S.a||today).getFullYear(),(S.a||today).getMonth(),1);modal.classList.add('on');all();
  })});
  modal.addEventListener('click',function(e){if(e.target===modal||e.target.closest('[data-close]'))modal.classList.remove('on')});
  $('dClear').addEventListener('click',function(){S.a=null;S.b=null;all()});
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(modal)modal.classList.remove('on');closeG()}});

// ---------- render everything ----------
function all(){
  var t=T(),u=U[S.unit],n=nights(),guests=t.ad(S.ad)+(S.ch?', '+t.ch(S.ch):'');
  set('hA',fmt(S.a));set('hB',fmt(S.b));set('hG',guests);
  set('oAd',S.ad);set('oCh',S.ch);
  if(gpop)gpop.querySelectorAll('[data-k]').forEach(function(b){
    var v=b.dataset.k==='ad'?S.ad:S.ch,s=+b.dataset.s,full=S.ad+S.ch>=MAXG;
    b.disabled=b.dataset.k==='ad'?(s<0?v<=1:full):(s<0?v<=0:full||v>=MAXCH);
  });
  set('dTitle',n?t.nights(n):(S.a?t.pickB:t.pickA));
  set('dSub',S.a?fmt(S.a,{day:'numeric',month:'long'})+(S.b?' → '+fmt(S.b,{day:'numeric',month:'long',year:'numeric'}):''):t.pick);
  if(calS)calS.render();if(calP)calP.render();if(modal&&modal.classList.contains('on'))calM.render();
  if($('sumImg')&&u.img)$('sumImg').src=u.img;
  if(u[L])set('sumName',u[L]);
  set('sumSub',(n?fmt(S.a,{day:'numeric',month:'short'})+' – '+fmt(S.b,{day:'numeric',month:'short'})+' · '+t.nights(n)+' · ':'')+guests);
  var body='';
  if(S.ad+S.ch>u.max)body+='<p class="save warn">'+t.over(u.max)+'</p>';
  if(n){
    // group nights by price; label weekday/weekend only when the unit has two prices
    var two=typeof u.p!=='number',rows={},tot=0;
    for(var d=S.a;d<S.b;d=D(d.getFullYear(),d.getMonth(),d.getDate()+1)){var p=price(S.unit,d);rows[p]=(rows[p]||0)+1;tot+=p}
    Object.keys(rows).sort(function(x,y){return x-y}).forEach(function(p){
      var lbl=two?' <small style="opacity:.6">('+(+p===u.p[1]?t.we:t.wd)+')</small>':'';
      body+='<div class="ln"><span>'+rows[p]+' × €'+p+lbl+'</span><b>€'+rows[p]*p+'</b></div>';
    });
    body+='<div class="ln"><span>'+t.extra+'</span><b>'+t.incl+'</b></div>'+
      '<div class="ln z"><span>'+t.comm+'</span><b>€0</b></div>'+
      '<div class="ln t"><span>'+t.tot+'</span><b>€'+tot+'</b></div>'+
      '<div class="save">'+t.save(Math.round(tot*.15))+'</div>';
  }else body+='<p class="empty">'+t.empty+'</p>';
  if($('sumBody'))$('sumBody').innerHTML=body;
}

// ---------- language: any element with data-en swaps its text ----------
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){
  L=b.dataset.l;document.documentElement.lang=L;
  document.querySelectorAll('.lang button').forEach(function(x){x.classList.toggle('on',x===b)});
  document.querySelectorAll('[data-en]').forEach(function(el){
    if(el.dataset.sr===undefined)el.dataset.sr=el.textContent;
    el.textContent=L==='en'?el.dataset.en:el.dataset.sr;
  });all();
})});

// ---------- nav + reveal ----------
var nav=$('nav');if(nav)addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>80)});
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
}else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('on')});

all();
// read-only snapshot for pages that hand the stay on (e.g. to a checkout page)
return {state:function(){return {unit:S.unit,a:S.a,b:S.b,ad:S.ad,ch:S.ch,nights:nights()}}};
}
