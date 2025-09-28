(() => {
  const itemForm = document.getElementById('itemForm');
  const nameInput = document.getElementById('name');
  const priceInput = document.getElementById('price');
  const qtyInput = document.getElementById('qty');
  const cartList = document.getElementById('cartList');
  const subtotalEl = document.getElementById('subtotal');
  const taxEl = document.getElementById('tax');
  const totalEl = document.getElementById('total');
  const paidInput = document.getElementById('paid');
  const finishBtn = document.getElementById('finishBtn');
  const clearBtn = document.getElementById('clearBtn');
  const changeBox = document.getElementById('changeBox');
  const receiptBox = document.getElementById('receiptBox');

  const TAX = 0.1;
  const fmt = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  let cart = [];

  function recalc(){
    const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
    const tax = subtotal*TAX;
    const total = subtotal+tax;
    subtotalEl.textContent = fmt(subtotal);
    taxEl.textContent = fmt(tax);
    totalEl.textContent = fmt(total);
    return {subtotal,tax,total};
  }

  function renderCart(){
    cartList.innerHTML='';
    cart.forEach(it=>{
      const li=document.createElement('li');
      li.textContent=`${it.name} - ${fmt(it.price)} x ${it.qty}`;
      cartList.appendChild(li);
    });
    if(cart.length===0) cartList.innerHTML='<li>Nenhum item</li>';
    recalc();
  }

  function addItem(name,price,qty){
    if(!name||price<=0||qty<=0) return;
    cart.push({name,price,qty});
    renderCart();
  }

  itemForm.addEventListener('submit',e=>{
    e.preventDefault();
    addItem(nameInput.value,parseFloat(priceInput.value),parseInt(qtyInput.value,10));
    itemForm.reset(); qtyInput.value=1;
    nameInput.focus();
  });

  clearBtn.addEventListener('click',()=>{
    cart=[];paidInput.value='';changeBox.textContent='';receiptBox.textContent='';
    renderCart();
  });

  finishBtn.addEventListener('click',()=>{
    const {subtotal,tax,total}=recalc();
    if(cart.length===0){alert('Nenhum item');return;}
    const paid=parseFloat(paidInput.value)||0;
    let troco=paid-total;
    changeBox.textContent=troco>=0?`Troco: ${fmt(troco)}`:`Faltam ${fmt(-troco)}`;

    let nota='=== NOTINHA ===\n';
    cart.forEach(it=>{
      nota+=`${it.name}  ${it.qty} x ${fmt(it.price)} = ${fmt(it.qty*it.price)}\n`;
    });
    nota+='------------------\n';
    nota+=`Subtotal: ${fmt(subtotal)}\n`;
    nota+=`Imposto: ${fmt(tax)}\n`;
    nota+=`TOTAL: ${fmt(total)}\n`;
    nota+=`Pago: ${fmt(paid)}\n`;
    nota+=troco>=0?`Troco: ${fmt(troco)}\n`:`Pagamento insuficiente\n`;
    nota+='==================\nObrigado!';
    receiptBox.textContent=nota;
  });

  renderCart();
})();
