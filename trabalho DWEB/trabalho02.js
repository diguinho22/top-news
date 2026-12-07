function mostrarTodas(){

tecnologia.style.display = "block"
esportes.style.display = "block"
brasil.style.display = "block"

mensagem.innerText = "Todas as notícias"
}

function mostrarTecnologia(){

tecnologia.style.display = "block"
esportes.style.display = "none"
brasil.style.display = "none"

mensagem.innerText = "Notícias de Tecnologia"
}

function mostrarEsportes(){

tecnologia.style.display = "none"
esportes.style.display = "block"
brasil.style.display = "none"

mensagem.innerText = "Notícias de Esportes"
}

function mostrarBrasil(){

tecnologia.style.display = "none"
esportes.style.display = "none"
brasil.style.display = "block"

mensagem.innerText = "Notícias do Brasil"
}

function pesquisar(){

let pesquisaTexto = pesquisa.value.toLowerCase().trim()

let cards = document.querySelectorAll(".card")

for(let i = 0; i < cards.length; i++){

let categoria = cards[i].innerText.toLowerCase()

if(categoria.includes(pesquisaTexto)){
cards[i].style.display = "block"
}
else{
cards[i].style.display = "none"
}

}

if(pesquisaTexto == ""){
mensagem.innerText = "Todas as notícias"
}
else{
mensagem.innerText = "Resultados da pesquisa: " + pesquisaTexto
}

}

function cadastrarNoticia(){

let titulo = tituloNoticia.value
let categoria = categoriaNoticia.value
let imagem = imagemNoticia.value
let descricao = descricaoNoticia.value
let conteudo = conteudoNoticia.value

if(titulo.trim() == ""){
mensagem.innerText = "Você precisa escrever o título da notícia!"
tituloNoticia.focus()
}

else if(categoria == "" || imagem == "" ||
descricao == "" || conteudo == ""){

mensagem.innerText = "Preencha todos os campos!"

}

else{

// Aqui continua o código de publicação
// que já fizemos anteriormente.

}

}

noticias.innerHTML +=
'<div class="card">' +
'<img src="' + imagem + '" alt="Imagem da notícia">' +
'<div class="conteudo">' +
'<p class="categoria">' + categoria + '</p>' +
'<h3>' + titulo + '</h3>' +
'<p>' + descricao + '</p>' +
'</div>' +
'</div>'

mensagem.innerText = "Notícia cadastrada com sucesso!"

tituloNova.value = ""
categoriaNova.value = ""
descricaoNova.value = ""
imagemNova.value = ""
}

}
function mostrarArtigoTecnologia(){

artigoTecnologia.style.display = "flex"
artigoEsportes.style.display = "none"
artigoBrasil.style.display = "none"

}

function mostrarArtigoEsportes(){

artigoTecnologia.style.display = "none"
artigoEsportes.style.display = "flex"
artigoBrasil.style.display = "none"

}

function mostrarArtigoBrasil(){

artigoTecnologia.style.display = "none"
artigoEsportes.style.display = "none"
artigoBrasil.style.display = "flex"

}
