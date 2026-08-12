const PRODUCTS = [
  {id:1,name:"Tech Classic",tag:"Mais Pedido",price:32.90,desc:"Blend de 180g, queijo cheddar artesanal, alface americana, tomate e molho especial da casa no pão brioche tostado.",img:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=300&q=80"},
  {id:2,name:"Bacon Crunchy",tag:"Novidade",price:38.90,desc:"Blend 200g, bacon artesanal crocante, cheddar defumado, cebola caramelizada e aioli no pão australiano.",img:"https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=300&q=80"},
  {id:3,name:"Combo Tech Classic",tag:"Econômico",price:62.90,desc:"Tech Classic + batata frita crocante (300g) + refrigerante 400ml à sua escolha.",img:"https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=300&q=80"},
  {id:4,name:"Combo Double Bacon",tag:"Favorito",price:62.90,desc:"Bacon Crunchy + onion rings crocantes + milkshake de baunilha ou chocolate.",img:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=300&q=80"},
  {id:5,name:"Brownie com Sorvete",tag:"Irresistível",price:19.90,desc:"Brownie de chocolate belga quente acompanhado de sorvete de baunilha e calda de caramelo.",img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=300&q=80"}
];

let cart = JSON.parse(localStorage.getItem("techburger_cart") || "[]");
let selectedPayment = "Dinheiro";

function saveCart(){ localStorage.setItem("techburger_cart",JSON.stringify(cart)); }
function cartCount(){ return cart.reduce((s,i)=>s+i.qty,0); }
function money(v){ return "R$ " + v.toFixed(2).replace(".",","); }
function subtotal(){ return cart.reduce((s,i)=>s+i.price*i.qty,0); }
function freight(){ return subtotal() >= 150 || subtotal() === 0 ? 0 : 6.99; }
function total(){ return subtotal()+freight(); }

function toast(msg){
  const el=document.getElementById("toast");
  el.textContent=msg; el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),1800);
}
function addToCart(id){
  const p=PRODUCTS.find(x=>x.id===id);
  const existing=cart.find(x=>x.id===id);
  if(existing) existing.qty++;
  else cart.push({...p,qty:1});
  saveCart(); render(); toast(`${p.name} adicionado ao carrinho`);
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);
  if(!item)return;
  item.qty+=delta;
  if(item.qty<=0) cart=cart.filter(x=>x.id!==id);
  saveCart(); render();
}
function clearCart(){
  cart=[];saveCart();render();toast("Carrinho esvaziado");
}

function header(){
 return `<header class="header">
   <div class="header-inner">
    <a class="logo" href="#home"><span class="logo-mark">T</span>Tech<span>Burger</span></a>
    <nav class="nav"><a href="#home" class="active">Home</a><a href="#home">Cardápio</a></nav>
    <div class="header-search">⌕ <input id="headerSearch" placeholder="Buscar hambúrgueres, combos..." /></div>
    <button class="cart-button" onclick="location.hash='cart'">🛒 Carrinho <span class="badge">${cartCount()}</span></button>
   </div>
 </header>`;
}

function home(){
 return `<div class="app">
  ${header()}
  <section class="hero"><div class="hero-inner">
    <span class="pill">🔥 Artesanal & Premium</span>
    <h1>O sabor que<br><span>Conecta Você</span></h1>
    <p>Hambúrgueres artesanais feitos com ingredientes selecionados. Cada mordida, uma experiência única.</p>
    <button class="hero-cta" onclick="document.querySelector('#menu').scrollIntoView({behavior:'smooth'})">Peça Agora →</button>
  </div></section>
  <section class="stats">
   <div class="stat"><strong>4.9★</strong><small>Avaliação</small></div>
   <div class="stat"><strong>12k+</strong><small>Clientes</small></div>
   <div class="stat"><strong>80+</strong><small>Sabores</small></div>
   <div class="stat"><strong>30min</strong><small>Entrega</small></div>
  </section>
  <main class="container" id="menu">
   <div class="search-row"><div class="main-search">⌕ <input id="menuSearch" placeholder="Buscar hambúrgueres, combos..." oninput="filterProducts(this.value)"><button class="search-btn">Buscar</button></div></div>
   <div class="promo"><small>PROMOÇÃO DO DIA</small><h3>Combo + Bebida</h3><p>Por apenas R$ 49,90 · Das 12h às 15h</p><button onclick="toast('Promoção aplicada!')">Aproveitar →</button></div>
   <div class="section-title"><h2>Destaques da Casa</h2><a href="#home">Ver todos</a></div>
   <div class="products" id="products"></div>
  </main>
  <nav class="bottom-nav"><button class="active" onclick="location.hash='home'">⌂<br>Home</button><button onclick="location.hash='cart'">🛒<br>Carrinho</button></nav>
 </div>`;
}

function renderProducts(list=PRODUCTS){
 const box=document.getElementById("products"); if(!box)return;
 box.innerHTML=list.map(p=>`<article class="product">
   <img class="product-img" src="${p.img}" alt="${p.name}">
   <div class="product-info"><div class="product-top"><h3>${p.name}</h3><span class="tag">${p.tag}</span></div><p>${p.desc}</p><div class="price">${money(p.price)}</div></div>
   <button class="add-btn" aria-label="Adicionar ${p.name}" onclick="addToCart(${p.id})">+</button>
 </article>`).join("");
}
function filterProducts(q){
 const value=q.toLowerCase();
 renderProducts(PRODUCTS.filter(p=>(p.name+" "+p.desc+" "+p.tag).toLowerCase().includes(value)));
}

function steps(active){
 return `<div class="steps">
  <div class="step ${active>=1?'done':''}"><div class="step-circle">${active>1?'✓':'1'}</div>Carrinho</div>
  <div class="step ${active>=2?'current':''} ${active>2?'done':''}"><div class="step-circle">${active>2?'✓':'2'}</div>Pagamento</div>
  <div class="step ${active>=3?'current':''}"><div class="step-circle">3</div>Acompanhar</div>
 </div>`;
}
function cartPage(){
 return `<div class="app">${header()}<div class="page-shell">${steps(1)}
 <main class="cart-wrap container">
  <div class="item-wrap">${cart.length?cart.map(i=>`<div class="cart-item">
   <img class="product-img" src="${i.img}" alt="${i.name}">
   <div><h3 style="font-size:10px;margin:0">${i.name}</h3><div class="price">${money(i.price)}</div></div>
   <button class="remove" onclick="changeQty(${i.id},-${i.qty})">remover</button>
   <div class="qty"><button onclick="changeQty(${i.id},-1)">−</button><strong>${i.qty}</strong><button onclick="changeQty(${i.id},1)">+</button></div>
  </div>`).join(""):`<div style="text-align:center;padding:45px 10px;color:#8f97a5;font-size:12px">Seu carrinho está vazio.</div>`}</div>
  <div class="add-more" onclick="location.hash='home'">+ Adicionar mais itens</div>
  <div class="summary"><h3>Resumo do pedido</h3>
   <div class="summary-row"><span>Subtotal</span><strong>${money(subtotal())}</strong></div>
   <div class="summary-row"><span>Taxa de entrega</span><strong>${money(freight())}</strong></div>
   <div class="summary-row summary-total"><span>Total</span><strong>${money(total())}</strong></div>
  </div>
  <div class="address"><div class="pin">⌖</div><div><small>Entregar em</small><strong>Av. Tecnologia, 1024 · Apto 42</strong></div><button class="change" onclick="toast('Área de endereço aberta')">Trocar</button></div>
  <button class="primary" onclick="goPayment()" ${cart.length?'':'disabled'}>Ir para Pagamento →</button>
 </main></div></div>`;
}
function goPayment(){ if(!cart.length){toast("Adicione um item primeiro");return} location.hash="payment"; }

function paymentPage(){
 const methods=[
  ["⚡","Pix","Aprovação imediata"],
  ["💳","Cartão de Crédito","Visa, Mastercard, Elo"],
  ["▣","Cartão de Débito","Visa, Mastercard, Elo"],
  ["💵","Dinheiro","Troco na entrega"]
 ];
 return `<div class="app">${header()}<div class="page-shell">${steps(2)}
 <main class="payment-wrap container">
  <h2 class="payment-title">Forma de Pagamento</h2><p class="subtitle">Selecione como deseja pagar</p>
  <div class="methods">${methods.map(m=>`<button class="method ${selectedPayment===m[1]?'selected':''}" onclick="selectedPayment='${m[1]}';render()">
    <span class="method-icon">${m[0]}</span><span style="text-align:left"><span class="method-title">${m[1]}</span><span class="method-desc">${m[2]}</span></span><span class="radio"></span>
  </button>`).join("")}</div>
  <div class="summary" style="margin-top:10px"><div class="summary-row summary-total" style="border:0;padding:0"><span>Total a pagar</span><strong>${money(total())}</strong></div></div>
  <button class="primary" onclick="finishOrder()">Pagar Agora</button>
 </main></div></div>`;
}
function finishOrder(){
 localStorage.setItem("techburger_last_total",total());
 localStorage.setItem("techburger_order","TB-0043");
 location.hash="tracking";
}

function trackingPage(){
 return `<div class="dark-page">
  <div class="dark-header"><div class="header-inner">
   <a class="logo" href="#home"><span class="logo-mark">T</span>Tech<span>Burger</span></a>
   <nav class="nav"><a href="#home">Home</a><a href="#home">Cardápio</a></nav>
   <div class="header-search"><span>⌕</span><input placeholder="Buscar hambúrgueres, combos..." /></div>
   <button class="cart-button" onclick="location.hash='cart'">🛒 Carrinho <span class="badge">${cartCount()}</span></button>
  </div></div>
  <main class="dark-content">
   <div class="track-top"><div class="logo"><span class="logo-mark">T</span>Tech<span>Burger</span></div><span class="status-pill">● Pedido em andamento</span></div>
   <div class="track-grid">
    <section>
     <div class="dark-card timer-card"><div class="timer"><div><strong id="timer">34:59</strong><small>restantes</small></div></div><div><div class="delivery-label">Tempo estimado de entrega</div><div class="delivery-time">34 minutos</div><div class="order-number">Pedido <b>#TB-0043</b></div><span class="address-chip">⌖ Av. Tecnologia, 1024 · Apto 42</span></div></div>
     <div class="dark-card order-status"><h3>Status do pedido</h3><div class="timeline">
      <div class="timeline-item active"><div class="timeline-icon">✓</div><b>Pedido confirmado</b><small>Seu pedido foi recebido com sucesso!</small></div>
      <div class="timeline-item"><div class="timeline-icon">⌛</div><b>Em preparo</b></div>
      <div class="timeline-item"><div class="timeline-icon">▰</div><b>Saiu para entrega</b></div>
      <div class="timeline-item"><div class="timeline-icon">🏍</div><b>Entregue!</b></div>
     </div></div>
    </section>
    <aside>
     <div class="dark-card" style="margin-bottom:12px"><h3 style="font-size:11px;margin:0 0 10px">Resumo do Pedido</h3>
      <div class="summary-row"><span>Subtotal</span><strong style="color:#fff">${money(subtotal())}</strong></div>
      <div class="summary-row"><span>Taxa de entrega</span><strong style="color:#fff">${money(freight())}</strong></div>
      <div class="summary-row summary-total" style="color:#fff;border-color:#354054"><span>Total pago</span><strong>${money(total())}</strong></div>
     </div>
     <div class="dark-card map-card"><div><div class="map-pin">🏍</div><strong>Rastreamento ao vivo</strong><span>Integração com Maps</span></div></div>
    </aside>
   </div>
  </main>
 </div>`;
}

function render(){
 const route=location.hash.replace("#","")||"home";
 if(route==="cart"){document.getElementById("app").innerHTML=cartPage();return}
 if(route==="payment"){document.getElementById("app").innerHTML=paymentPage();return}
 if(route==="tracking"){document.getElementById("app").innerHTML=trackingPage();startTimer();return}
 document.getElementById("app").innerHTML=home();
 renderProducts();
}
let timerSeconds=34*60+59;
function startTimer(){
 clearInterval(window.tbTimer);
 window.tbTimer=setInterval(()=>{
  const el=document.getElementById("timer");if(!el)return;
  timerSeconds=Math.max(0,timerSeconds-1);
  const m=String(Math.floor(timerSeconds/60)).padStart(2,"0");
  const s=String(timerSeconds%60).padStart(2,"0");
  el.textContent=`${m}:${s}`;
 },1000);
}
window.addEventListener("hashchange",render);
render();
