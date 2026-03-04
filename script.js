
const numeroWhats="5534999783791";

const tradicionais=[
{nome:"Tradicional",preco:18},
{nome:"Carne",preco:20},
{nome:"Frango",preco:20},
{nome:"Costela",preco:22},
{nome:"O Brabo",preco:28}
];

const especiais=[
{nome:"Tradicional Especial",preco:22},
{nome:"Carne Especial",preco:24},
{nome:"Frango Especial",preco:24},
{nome:"Costela Especial",preco:25},
{nome:"O Brabo Especial",preco:32}
];

let cart=[];

function render(lista,id){
const container=document.getElementById(id);
lista.forEach(p=>{
container.innerHTML+=`
<div class="card">
<img src="https://images.unsplash.com/featured/?hotdog&${Math.random()}">
<h3>${p.nome}</h3>
<div class="price">R$ ${p.preco}</div>
<button class="btn" onclick='addCart(${JSON.stringify(p)})'>Adicionar</button>
</div>`;
});
}

render(tradicionais,"tradicional");
render(especiais,"especial");

function addCart(produto){cart.push(produto);updateCart();}

function updateCart(){
let subtotal=0;
let html="";
cart.forEach((item,i)=>{
subtotal+=item.preco;
html+=`<p>${item.nome} - R$ ${item.preco}</p>`;
});
document.getElementById("cartItems").innerHTML=html;
document.getElementById("subtotal").innerText=subtotal;
document.getElementById("count").innerText=cart.length;
calcularTotal();
document.getElementById("whatsBtn").style.display=cart.length>0?"block":"none";
}

function calcularTotal(){
let subtotal=Number(document.getElementById("subtotal").innerText);
let taxa=Number(document.getElementById("bairro").value||0);
document.getElementById("taxa").innerText=taxa;
document.getElementById("total").innerText=subtotal+taxa;
document.getElementById("totalBtn").innerText=subtotal+taxa;
}

document.getElementById("bairro").addEventListener("change",calcularTotal);

function verificarPagamento(){
let pagamento=document.getElementById("pagamento").value;
document.getElementById("troco").style.display=(pagamento==="Dinheiro")?"block":"none";
document.getElementById("pixArea").style.display=(pagamento==="PIX")?"block":"none";
}

function copiarPix(){
navigator.clipboard.writeText("067.094.116-64");
alert("Chave PIX copiada!");
}

function toggleCart(){
document.getElementById("cartModal").classList.toggle("active");
}

function checkout(){
let nome=document.getElementById("nome").value.trim();
let endereco=document.getElementById("endereco").value.trim();
let bairro=document.getElementById("bairro");
let pagamento=document.getElementById("pagamento").value;

if(!nome||!endereco||bairro.value===""||!pagamento||cart.length===0){
alert("Preencha todos os dados!");
return;
}

let subtotal=0;
let mensagem=`🐯 NOVO PEDIDO\n\n`;
mensagem+=`Nome: ${nome}\n`;
mensagem+=`Bairro: ${bairro.options[bairro.selectedIndex].text}\n`;
mensagem+=`Endereço: ${endereco}\n\n`;

cart.forEach(item=>{
subtotal+=item.preco;
mensagem+=`${item.nome} - R$ ${item.preco}\n`;
});

let taxa=Number(document.getElementById("taxa").innerText);
let total=subtotal+taxa;

mensagem+=`\nTotal: R$ ${total}\nPagamento: ${pagamento}`;

let msg=encodeURIComponent(mensagem);
window.location.href=`https://wa.me/${numeroWhats}?text=${msg}`;
}
