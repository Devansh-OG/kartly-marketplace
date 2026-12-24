(function(){
var ICONS={
 headphones:'<path d="M20 60V50a30 30 0 0 1 60 0v10"/><rect x="14" y="56" width="14" height="24" rx="7"/><rect x="72" y="56" width="14" height="24" rx="7"/>',
 watch:'<rect x="30" y="30" width="40" height="40" rx="12"/><path d="M38 30l3-14h18l3 14M38 70l3 14h18l3-14M50 42v9l6 4"/>',
 laptop:'<rect x="22" y="28" width="56" height="38" rx="5"/><path d="M12 74h76l-5 8H17Z"/>',
 phone:'<rect x="32" y="14" width="36" height="72" rx="8"/><path d="M45 22h10M46 78h8"/>',
 bottle:'<path d="M43 14h14v10l7 10v46a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6V34l7-10Z"/><path d="M36 50h28M36 64h28"/>',
 shoe:'<path d="M10 62c12 0 16-12 24-12l8 8c8 0 16 3 22 9h18a8 8 0 0 1 8 8v3H10Z"/><path d="M42 56l5-7M54 62l5-7"/>',
 lamp:'<path d="M32 18h36l9 32H23Z"/><path d="M50 50v30M34 84h32"/>',
 book:'<path d="M18 20c10-4 22-4 32 2 10-6 22-6 32-2v56c-10-4-22-4-32 2-10-6-22-6-32-2Z"/><path d="M50 22v56"/>',
 camera:'<rect x="12" y="30" width="76" height="48" rx="9"/><circle cx="50" cy="54" r="15"/><path d="M34 30l5-9h22l5 9"/>',
 speaker:'<rect x="26" y="12" width="48" height="76" rx="10"/><circle cx="50" cy="60" r="15"/><circle cx="50" cy="30" r="5"/>',
 chair:'<path d="M30 14h40l-4 36H34ZM26 50h48v10H26ZM34 60v26M66 60v26"/>',
 pan:'<circle cx="42" cy="54" r="26"/><circle cx="42" cy="54" r="16"/><path d="M68 48l24-8"/>',
 bag:'<rect x="24" y="26" width="52" height="60" rx="14"/><path d="M38 26v-6a12 12 0 0 1 24 0v6M34 56h32M38 44h24"/>',
 keyboard:'<rect x="10" y="30" width="80" height="42" rx="8"/><path d="M22 42h4M34 42h4M46 42h4M58 42h4M70 42h8M22 52h8M38 52h24M70 52h8M30 62h40"/>',
 tshirt:'<path d="M36 16 14 28l8 16 10-5v43h36V39l10 5 8-16-22-12c-2 6-8 10-14 10s-12-4-14-10Z"/>',
 plant:'<path d="M50 84V50M50 56C34 56 26 46 26 32c14 0 24 8 24 24ZM50 48c0-14 8-24 24-24 0 14-8 24-24 24Z"/><path d="M36 84h28l-3-14H39Z"/>',
 mug:'<path d="M24 30h46v38a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14Z"/><path d="M70 40h8a8 8 0 0 1 0 22h-8M36 16c0 6 6 6 6 12M50 16c0 6 6 6 6 12"/>'
};

var P=[
 {id:1,f:'aurora-headphones',n:'Aurora ANC Wireless Headphones',b:'Sonic',c:'Electronics',p:4999,o:7999,r:4.6,v:2841,h:262,i:'headphones',t:'Bestseller',d:'Adaptive noise cancelling, 40 hour battery and a fold-flat case. Multipoint pairing keeps your laptop and phone connected.'},
 {id:2,f:'pulse-smartwatch',n:'Pulse Fit Smartwatch, 44 mm',b:'Nord',c:'Electronics',p:5499,o:8999,r:4.4,v:1560,h:198,i:'watch',t:'Hot deal',d:'Heart rate, sleep and GPS tracking with a bright always-on display and seven day battery.'},
 {id:3,f:'airslate-laptop',n:'AirSlate 14 Ultralight Laptop',b:'Veda',c:'Electronics',p:34990,o:42990,r:4.5,v:987,h:222,i:'laptop',d:'1.1 kg aluminium body, 16 GB memory and a 14 inch matte display built for long days.'},
 {id:4,f:'orbit-speaker',n:'Orbit 360 Bluetooth Speaker',b:'Sonic',c:'Electronics',p:2499,o:3999,r:4.3,v:3210,h:305,i:'speaker',t:'Deal',d:'Room-filling 360 degree sound, IP67 water resistance and twelve hours of playback.'},
 {id:5,f:'lumen-camera',n:'Lumen Mirrorless Camera Kit',b:'Optix',c:'Electronics',p:44990,o:52990,r:4.7,v:642,h:18,i:'camera',d:'24 MP sensor, 4K video and a collapsible 16-50 mm kit lens that fits in a jacket pocket.'},
 {id:6,f:'tactile-keyboard',n:'Tactile 75 Mechanical Keyboard',b:'Keyforge',c:'Electronics',p:3999,o:5499,r:4.6,v:1425,h:172,i:'keyboard',d:'Hot-swappable switches, gasket-mounted plate and per-key lighting over wired or wireless.'},
 {id:7,f:'strata-sneakers',n:'Strata Trail Running Sneakers',b:'Ridgeline',c:'Sports',p:3299,o:4999,r:4.5,v:2210,h:24,i:'shoe',t:'Bestseller',d:'Cushioned midsole, grippy lugs and a breathable knit upper for road to trail runs.'},
 {id:8,f:'summit-backpack',n:'Summit 28L Hiking Backpack',b:'Ridgeline',c:'Sports',p:2799,o:3999,r:4.4,v:870,h:150,i:'bag',d:'Ventilated back panel, rain cover and hydration sleeve with a lifetime stitching guarantee.'},
 {id:9,f:'steel-bottle',n:'Insulated Steel Bottle, 750 ml',b:'Hydra',c:'Sports',p:799,o:1199,r:4.7,v:5120,h:190,i:'bottle',t:'Top rated',d:'Keeps drinks cold for 24 hours or hot for 12. Leakproof lid and powder-coated finish.'},
 {id:10,f:'cotton-tee',n:'Everyday Organic Cotton Tee',b:'Loom',c:'Fashion',p:599,o:899,r:4.3,v:3340,h:12,i:'tshirt',d:'Heavyweight 220 gsm organic cotton that softens with every wash. Pre-shrunk.'},
 {id:11,f:'cityline-backpack',n:'Cityline Commuter Backpack',b:'Loom',c:'Fashion',p:1999,o:2799,r:4.5,v:1190,h:330,i:'bag',t:'Hot deal',d:'Water-resistant shell, padded laptop compartment and a hidden back pocket.'},
 {id:12,f:'halo-lamp',n:'Halo Arc Floor Lamp',b:'Casa',c:'Home',p:3499,o:5199,r:4.4,v:540,h:40,i:'lamp',t:'Hot deal',d:'Dimmable warm-white LED on a weighted base with a sweeping arc arm.'},
 {id:13,f:'ergo-chair',n:'Ergo Mesh Desk Chair',b:'Casa',c:'Home',p:9999,o:14999,r:4.2,v:1033,h:210,i:'chair',d:'Adjustable lumbar support, 4D armrests and a breathable mesh back for full-day sitting.'},
 {id:14,f:'terra-planters',n:'Terra Ceramic Planter Set',b:'Casa',c:'Home',p:1299,o:1899,r:4.6,v:760,h:140,i:'plant',d:'Three glazed planters with drainage trays and bamboo stands in graduated sizes.'},
 {id:15,f:'forge-pan',n:'Forge Nonstick Pan, 28 cm',b:'Hearth',c:'Kitchen',p:1499,o:2299,r:4.5,v:2890,h:12,i:'pan',t:'Deal',d:'Ceramic-reinforced nonstick coating that works on induction and goes in the oven to 230 °C.'},
 {id:16,f:'stoneware-mugs',n:'Stoneware Mug Set of 4',b:'Hearth',c:'Kitchen',p:899,o:1299,r:4.6,v:1680,h:165,i:'mug',d:'Reactive-glaze stoneware, 350 ml each. Microwave and dishwasher safe.'},
 {id:17,f:'notebook-bundle',n:'The Deep Work Notebook Bundle',b:'Pagewell',c:'Books',p:499,o:749,r:4.8,v:4410,h:35,i:'book',t:'Top rated',d:'A dotted hardcover journal with a guided planner and a pocket for loose notes.'},
 {id:18,f:'slim-smartphone',n:'Slim Smartphone, 128 GB',b:'Veda',c:'Electronics',p:17999,o:21999,r:4.3,v:2105,h:280,i:'phone',d:'6.5 inch OLED display, 50 MP camera and fast wired and wireless charging.'}
];

var CATS=['All'].concat(P.map(function(x){return x.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
var $=function(s){return document.querySelector(s)};
var money=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var page=document.body.dataset.page||'home';
var params=new URLSearchParams(location.search);

var st={
  cat:params.get('cat')||'All',
  q:params.get('q')||'',
  sort:params.get('sort')||'feat',
  minr:+(params.get('minr')||0),
  maxp:+(params.get('maxp')||50000),
  wishOnly:params.get('wish')==='1'
};
var promoCode='';
var cart={},wish={};
try{
  cart=JSON.parse(localStorage.getItem('kartly-cart')||'{}')||{};
  wish=JSON.parse(localStorage.getItem('kartly-wish')||'{}')||{};
  var savedTheme=localStorage.getItem('kartly-theme');
  if(savedTheme)document.documentElement.dataset.theme=savedTheme;
}catch(e){}
function save(){try{localStorage.setItem('kartly-cart',JSON.stringify(cart));localStorage.setItem('kartly-wish',JSON.stringify(wish))}catch(e){}}

function art0(p,size){
  var h=p.h,h2=(h+40)%360;
  var uid='g'+p.id+(size||'');
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="'+p.n+'"><defs><linearGradient id="'+uid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+h+',78%,62%)"/><stop offset="1" stop-color="hsl('+h2+',70%,38%)"/></linearGradient></defs><rect width="100" height="100" fill="url(#'+uid+')"/><circle cx="82" cy="18" r="30" fill="rgba(255,255,255,.12)"/><circle cx="14" cy="92" r="26" fill="rgba(255,255,255,.08)"/><g transform="translate(14 14) scale(.72)" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">'+ICONS[p.i]+'</g></svg>';
}
function art(p,size){
  return '<span class="ph">'+art0(p,size)+'<img class="pimg" src="images/'+p.f+'.jpg" alt="'+p.n+'"'+(size?'':' loading="lazy"')+'></span>';
}
function stars(r){return '<span class="stars" style="--r:'+r+'" aria-hidden="true">★★★★★</span>'}
function disc(p){return Math.round((1-p.p/p.o)*100)}

function card(p){
  var w=wish[p.id];
  return '<article class="card" data-id="'+p.id+'">'+
   (p.t?'<span class="badge'+(/Bestseller|Top/.test(p.t)?' alt':'')+'">'+p.t+'</span>':'')+
   '<button class="heart" data-act="wish" aria-pressed="'+(!!w)+'" aria-label="Save '+p.n+'"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9Z"/></svg></button>'+
   '<button class="pic" data-act="view" aria-label="Quick view '+p.n+'" style="border:0;background:none">'+art(p)+'</button>'+
   '<div class="info"><div class="brand">'+p.b+'</div><a class="name" href="product.html?id='+p.id+'">'+p.n+'</a>'+
   '<div class="rate">'+stars(p.r)+'<span>'+p.r.toFixed(1)+' ('+p.v.toLocaleString()+')</span></div>'+
   '<div class="price"><b>'+money(p.p)+'</b><s>'+money(p.o)+'</s><em>'+disc(p)+'% off</em></div>'+
   '<button class="add" data-act="add">Add to cart</button></div></article>';
}

function renderNav(){
  var sel=$('#catSel'),rail=$('#rail'),q=$('#q');
  if(sel)sel.innerHTML=CATS.map(function(c){return '<option'+(st.cat===c?' selected':'')+'>'+c+'</option>'}).join('');
  if(q&&st.q)q.value=st.q;
  if(rail){
    rail.innerHTML=CATS.map(function(c){
      if(page==='shop'){
        return '<button class="chip" data-cat="'+c+'" aria-pressed="'+(st.cat===c)+'">'+c+'</button>';
      }
      return '<a class="chip" href="shop.html?cat='+encodeURIComponent(c)+'">'+c+'</a>';
    }).join('');
  }
}

function filtered(){
  var q=st.q.trim().toLowerCase();
  var a=P.filter(function(p){
    return (st.cat==='All'||p.c===st.cat)&&p.p<=st.maxp&&p.r>=st.minr&&(!st.wishOnly||wish[p.id])&&
      (!q||(p.n+' '+p.b+' '+p.c).toLowerCase().indexOf(q)>-1);
  });
  var s=st.sort;
  if(s==='lo')a.sort(function(x,y){return x.p-y.p});
  if(s==='hi')a.sort(function(x,y){return y.p-x.p});
  if(s==='rate')a.sort(function(x,y){return y.r-x.r||y.v-y.v});
  if(s==='disc')a.sort(function(x,y){return disc(y)-disc(x)});
  return a;
}

function renderGrid(){
  var g=$('#grid');
  if(!g)return;
  var a=filtered();
  g.innerHTML=a.length?a.map(card).join(''):'<div class="empty">'+(st.wishOnly?'You have not saved anything yet. Tap the heart on a product to keep it here.':'Nothing matches those filters. Try widening the price or rating.')+'</div>';
  if($('#res'))$('#res').textContent=a.length+' product'+(a.length===1?'':'s');
  if($('#shopTitle'))$('#shopTitle').textContent=st.wishOnly?'Saved items':(st.cat==='All'?'All products':st.cat);
}

function renderCategories(){
  var cg=$('#catGrid');
  if(!cg)return;
  var cats=CATS.slice(1);
  cg.innerHTML=cats.map(function(c){
    var items=P.filter(function(p){return p.c===c});
    return '<a class="catcard" href="shop.html?cat='+encodeURIComponent(c)+'">'+
      '<div class="cthumb">'+art(items[0],'cat')+'</div>'+
      '<div class="cmeta"><b>'+c+'</b><span>'+items.length+' item'+(items.length===1?'':'s')+'</span></div>'+
      '</a>';
  }).join('');
}

function renderDeals(limit){
  var dr=$('#dealRow');
  if(!dr)return;
  var d=P.filter(function(p){return disc(p)>=28}).sort(function(x,y){return disc(y)-disc(x)});
  if(limit)d=d.slice(0,limit);
  dr.innerHTML=d.map(card).join('');
}

function cartLines(){return Object.keys(cart).map(function(id){var p=P.filter(function(x){return x.id==id})[0];return p&&{p:p,q:cart[id]}}).filter(Boolean)}

function renderCart(){
  var L=cartLines(),n=0,sub=0;
  L.forEach(function(l){n+=l.q;sub+=l.q*l.p.p});
  var c=$('#cartCount');if(c){c.textContent=n;c.hidden=!n;}
  var wc=Object.keys(wish).filter(function(k){return wish[k]}).length,w=$('#wishCount');if(w){w.textContent=wc;w.hidden=!wc;}
  if($('#items')){
    $('#items').innerHTML=L.length?L.map(function(l){
      return '<div class="line" data-id="'+l.p.id+'"><div class="th">'+art(l.p,'c')+'</div><div class="t"><b>'+l.p.n+'</b><span>'+money(l.p.p)+' each</span><div><span class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>'+l.q+'</span><button data-q="1" aria-label="Increase">+</button></span> <button class="rm" data-q="rm">Remove</button></div></div><b>'+money(l.p.p*l.q)+'</b></div>';
    }).join(''):'<div class="empty" style="margin-top:20px">Your cart is empty. Add something you like and it will wait here.</div>';
  }
  var free=999,left=Math.max(0,free-sub),ship=sub>=free||!sub?0:49;
  if($('#sum')){
    $('#sum').innerHTML=L.length?
      '<div class="note">'+(left?'Add '+money(left)+' more for free delivery':'You have free delivery')+'</div><div class="progress"><i style="width:'+Math.min(100,sub/free*100)+'%"></i></div>'+
      '<div class="row"><span>Subtotal</span><span>'+money(sub)+'</span></div><div class="row"><span>Delivery</span><span>'+(ship?money(ship):'Free')+'</span></div>'+
      '<div class="row tot"><span>Total</span><span>'+money(sub+ship)+'</span></div><a class="add" href="cart.html">Review cart & checkout</a><div class="note">Prices include GST. Demo storefront only.</div>':'';
  }
  if(page==='cart')renderCartPage(L,sub,free,left,ship);
  save();
}

function renderCartPage(L,sub,free,left,ship){
  var box=$('#cartPageItems'),sbox=$('#cartPageSum'),wbox=$('#savedGrid');
  if(box){
    box.innerHTML=L.length?L.map(function(l){
      return '<div class="cline" data-id="'+l.p.id+'"><div class="th">'+art(l.p,'cp')+'</div><div class="t"><a class="name" href="product.html?id='+l.p.id+'"><b>'+l.p.n+'</b></a><span>'+l.p.b+' · '+money(l.p.p)+' each</span><div><span class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>'+l.q+'</span><button data-q="1" aria-label="Increase">+</button></span> <button class="rm" data-q="rm">Remove</button></div></div><b>'+money(l.p.p*l.q)+'</b></div>';
    }).join(''):'<div class="empty">Your cart is empty. <a href="shop.html" style="color:var(--brand);font-weight:600">Browse all products</a> to add items.</div>';
  }
  if(sbox){
    var discount=promoCode==='KARTLY10'?Math.round(sub*0.1):0;
    sbox.innerHTML='<h3>Order summary</h3>'+
      '<div class="note">'+(left?'Add '+money(left)+' more for free delivery':'You unlocked free delivery')+'</div>'+
      '<div class="progress"><i style="width:'+Math.min(100,sub/free*100)+'%"></i></div>'+
      '<div class="row"><span>Subtotal</span><span>'+money(sub)+'</span></div>'+
      (discount?'<div class="row" style="color:var(--good)"><span>Promo (KARTLY10)</span><span>−'+money(discount)+'</span></div>':'')+
      '<div class="row"><span>Delivery</span><span>'+(ship?money(ship):'Free')+'</span></div>'+
      '<div class="row tot"><span>Total</span><span>'+money(Math.max(0,sub-discount+ship))+'</span></div>'+
      '<form class="promo" id="promoForm"><input id="promoIn" placeholder="Promo code (try KARTLY10)" value="'+promoCode+'"><button class="chip" type="submit">Apply</button></form>'+
      '<button class="add" id="checkout"'+(L.length?'':' disabled')+'>Place demo order</button>'+
      '<div class="note">Demo store: no payment is charged and no real order is placed.</div>';
  }
  if(wbox){
    var saved=P.filter(function(p){return wish[p.id]});
    wbox.innerHTML=saved.length?saved.map(card).join(''):'<div class="empty">No saved items yet. Tap the heart icon on any product to bookmark it here.</div>';
  }
}

function renderProductPage(){
  var pid=+(params.get('id')||1);
  var p=P.filter(function(x){return x.id===pid})[0]||P[0];
  document.title=p.n+' · Kartly marketplace';
  if($('#pdpCrumb'))$('#pdpCrumb').innerHTML='<a href="index.html">Home</a> › <a href="shop.html?cat='+encodeURIComponent(p.c)+'">'+p.c+'</a> › <span>'+p.n+'</span>';
  if($('#pdp')){
    $('#pdp').innerHTML=
      '<div class="pic">'+art(p,'pdp')+'</div>'+
      '<div class="pdp-body" data-id="'+p.id+'">'+
        '<div class="brand">'+p.b+' · '+p.c+'</div>'+
        '<h1>'+p.n+'</h1>'+
        '<div class="rate">'+stars(p.r)+'<span>'+p.r.toFixed(1)+' · '+p.v.toLocaleString()+' ratings</span></div>'+
        '<div class="price"><b>'+money(p.p)+'</b><s>'+money(p.o)+'</s><em>Save '+money(p.o-p.p)+' ('+disc(p)+'% off)</em></div>'+
        '<p>'+p.d+'</p>'+
        '<p style="color:var(--good);font-weight:500">In stock · Free delivery over ₹999</p>'+
        '<div class="pdp-actions">'+
          '<button class="add" data-act="add">Add to cart</button>'+
          '<button class="chip" data-act="wish">'+(wish[p.id]?'Saved to favourites':'Save for later')+'</button>'+
          '<a class="chip" href="cart.html">Go to cart</a>'+
        '</div>'+
        '<div class="specs">'+
          '<div class="spec"><span>Brand</span><b>'+p.b+'</b></div>'+
          '<div class="spec"><span>Category</span><b>'+p.c+'</b></div>'+
          '<div class="spec"><span>Warranty</span><b>1 year standard</b></div>'+
          '<div class="spec"><span>Returns</span><b>30-day easy return</b></div>'+
        '</div>'+
      '</div>';
  }
  if($('#relGrid')){
    var rel=P.filter(function(x){return x.id!==p.id&&x.c===p.c}).concat(P.filter(function(x){return x.id!==p.id&&x.c!==p.c})).slice(0,4);
    $('#relGrid').innerHTML=rel.map(card).join('');
  }
}

function toast(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},2200)}
function add(id){cart[id]=(cart[id]||0)+1;renderCart();var p=P.filter(function(x){return x.id==id})[0];toast('Added to cart: '+p.n)}
function openDrawer(on){if(!$('#drawer'))return;$('#drawer').classList.toggle('on',on);$('#drawer').setAttribute('aria-hidden',!on);$('#scrim').classList.toggle('on',on||($('#modal')&&!$('#modal').hidden&&$('#modal').classList.contains('on')))}

function openModal(id){
  var p=P.filter(function(x){return x.id==id})[0],m=$('#modal');
  if(!m||!p)return;
  m.hidden=false;
  m.innerHTML='<button class="close" data-act="close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="pic">'+art(p,'m')+'</div><div class="mbody" data-id="'+p.id+'"><div class="brand">'+p.b+' · '+p.c+'</div><h2 id="mname">'+p.n+'</h2><div class="rate">'+stars(p.r)+'<span>'+p.r.toFixed(1)+' · '+p.v.toLocaleString()+' ratings</span></div><div class="price"><b>'+money(p.p)+'</b><s>'+money(p.o)+'</s><em>Save '+money(p.o-p.p)+'</em></div><p>'+p.d+'</p><p style="color:var(--good);font-weight:500">In stock · Delivery in 2 to 4 days</p><div class="pdp-actions"><button class="add" data-act="add">Add to cart</button><a class="chip" href="product.html?id='+p.id+'">Full details</a><button class="chip" data-act="wish">'+(wish[p.id]?'Saved':'Save')+'</button></div></div>';
  requestAnimationFrame(function(){m.classList.add('on');$('#scrim').classList.add('on')});
}
function closeAll(){
  if($('#modal'))$('#modal').classList.remove('on');
  if($('#drawer')){$('#drawer').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true');}
  if($('#scrim'))$('#scrim').classList.remove('on');
  setTimeout(function(){if($('#modal')&&!$('#modal').classList.contains('on'))$('#modal').hidden=true},220);
}

/* global events */
document.addEventListener('click',function(e){
  var el=e.target.closest('[data-act],[data-cat],[data-q]');
  if(!el)return;
  var act=el.dataset.act,host=el.closest('[data-id]'),id=host&&host.dataset.id;
  if(el.dataset.cat&&!act){
    if(page==='shop'){e.preventDefault();st.cat=el.dataset.cat;st.wishOnly=false;renderNav();renderGrid();}
    return;
  }
  if(el.dataset.q){
    var l=el.closest('.line,.cline'),lid=l.dataset.id,q=el.dataset.q;
    if(q==='rm')delete cart[lid];else{cart[lid]+=+q;if(cart[lid]<1)delete cart[lid]}
    renderCart();return;
  }
  if(act==='add'){add(id)}
  else if(act==='view'){openModal(id)}
  else if(act==='close'){closeAll()}
  else if(act==='wish'){
    wish[id]=!wish[id];if(!wish[id])delete wish[id];
    renderCart();renderGrid();renderDeals(page==='home'?8:0);
    if(page==='product')renderProductPage();
    if(el.classList.contains('chip'))el.textContent=wish[id]?'Saved to favourites':'Save for later';
    toast(wish[id]?'Saved to favourites':'Removed from favourites');
  }
});

document.addEventListener('error',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('pimg'))t.remove()},true);
document.addEventListener('submit',function(e){
  if(e.target&&e.target.id==='promoForm'){
    e.preventDefault();
    promoCode=($('#promoIn').value||'').trim().toUpperCase();
    renderCart();
    toast(promoCode==='KARTLY10'?'10% promo applied!':'Try code KARTLY10');
  }
});
document.addEventListener('click',function(e){
  if(e.target&&e.target.id==='checkout')toast('Demo order placed! Thank you for shopping at Kartly');
});

if($('#cartBtn'))$('#cartBtn').onclick=function(){openDrawer(true)};
if($('#dclose'))$('#dclose').onclick=closeAll;
if($('#scrim'))$('#scrim').onclick=closeAll;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
if($('#themeBtn'))$('#themeBtn').onclick=function(){
  var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  var next=dark?'light':'dark';
  r.dataset.theme=next;
  try{localStorage.setItem('kartly-theme',next)}catch(e){}
};

if($('#searchForm'))$('#searchForm').onsubmit=function(e){
  e.preventDefault();
  var qv=$('#q')?$('#q').value.trim():'';
  var cv=$('#catSel')?$('#catSel').value:'All';
  if(page==='shop'){st.q=qv;st.cat=cv;st.wishOnly=false;renderNav();renderGrid();}
  else{location.href='shop.html?cat='+encodeURIComponent(cv)+(qv?'&q='+encodeURIComponent(qv):'');}
};

/* countdown timer */
function tick(){
  if(!$('#th'))return;
  var n=new Date(),e=new Date(n);e.setHours(24,0,0,0);
  var s=Math.max(0,Math.floor((e-n)/1000)),pad=function(x){return String(x).padStart(2,'0')};
  $('#th').textContent=pad(Math.floor(s/3600));$('#tm').textContent=pad(Math.floor(s%3600/60));$('#ts').textContent=pad(s%60);
}
if($('#th')){tick();setInterval(tick,1000);}

/* page-specific setup */
renderNav();
if(page==='home'){
  var sl=$('#slides');
  if(sl){
    var slide=function(d){sl.scrollBy({left:d*sl.clientWidth,behavior:'smooth'})};
    if($('#prev'))$('#prev').onclick=function(){slide(-1)};
    if($('#next'))$('#next').onclick=function(){slide(1)};
    var auto=setInterval(function(){if(document.hidden)return;var end=sl.scrollLeft+sl.clientWidth+8>=sl.scrollWidth;end?sl.scrollTo({left:0,behavior:'smooth'}):slide(1)},6500);
    sl.addEventListener('pointerdown',function(){clearInterval(auto)});
  }
  renderCategories();
  renderDeals(8);
  renderGrid();
}
if(page==='shop'){
  if($('#q'))$('#q').oninput=function(){st.q=this.value;renderGrid()};
  if($('#catSel'))$('#catSel').onchange=function(){st.cat=this.value;st.wishOnly=false;renderNav();renderGrid()};
  if($('#sort')){$('#sort').value=st.sort;$('#sort').onchange=function(){st.sort=this.value;renderGrid()}}
  if($('#minr')){$('#minr').value=String(st.minr);$('#minr').onchange=function(){st.minr=+this.value;renderGrid()}}
  if($('#maxp')){$('#maxp').value=String(st.maxp);$('#maxo').textContent=money(st.maxp);$('#maxp').oninput=function(){st.maxp=+this.value;$('#maxo').textContent=money(this.value);renderGrid()}}
  renderGrid();
}
if(page==='deals'){
  renderDeals(0);
}
if(page==='product'){
  renderProductPage();
}
renderCart();
})();
