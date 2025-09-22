let listaAmigos = [];

function adicionarAmigo() {
   let nomeParaAdicionar = document.getElementById('amigo');
   let nome = nomeParaAdicionar.value;
   
   if (nome == '') {
      alert("Por favor, insira um nome.");
      return;
   }

   // Verificação de duplicados
   if (listaAmigos.includes(nome)) {
      alert("Esse nome já foi adicionado.");
      nomeParaAdicionar.value = '';
      return;
   }

   listaAmigos.push(nome);
   atualizarLista();

   nomeParaAdicionar.value = '';
}


function atualizarLista() {  
  const lista = document.getElementById('listaAmigos');  
  lista.innerHTML = "";
  
  for (let i = 0; i < listaAmigos.length; i++) {    
    const item = document.createElement("li");
   
    item.textContent = listaAmigos[i];

    lista.appendChild(item);
  }
}

function sortearAmigo() {
  let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);

  let amigoSorteado = listaAmigos[indiceAleatorio];

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `O amigo sorteado foi: <strong>${amigoSorteado}</strong>`;
}

document.getElementById('amigo').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    adicionarAmigo();
  }
});