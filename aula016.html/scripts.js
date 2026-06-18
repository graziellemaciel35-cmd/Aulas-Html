const divListaFilme = document.querySelector("#lista_filmes")
const botoes = document.querySelectorAll("[data-genero]")

const filmes = [
  // TERROR (10)
  { titulo: "Invocação do Mal", genero: "Terror", ano: 2013 },
  { titulo: "Hereditário", genero: "Terror", ano: 2018 },
  { titulo: "It: A Coisa", genero: "Terror", ano: 2017 },
  { titulo: "O Exorcista", genero: "Terror", ano: 1973 },
  { titulo: "Corra!", genero: "Terror", ano: 2017 },
  { titulo: "A Bruxa", genero: "Terror", ano: 2015 },
  { titulo: "Atividade Paranormal", genero: "Terror", ano: 2007 },
  { titulo: "O Iluminado", genero: "Terror", ano: 1980 },
  { titulo: "Midsommar", genero: "Terror", ano: 2019 },
  { titulo: "Pânico", genero: "Terror", ano: 1996 },

  // COMEDIA (10)
  { titulo: "As Branquelas", genero: "Comédia", ano: 2004 },
  { titulo: "Se Beber, Não Case!", genero: "Comédia", ano: 2009 },
  { titulo: "Todo Mundo em Pânico", genero: "Comédia", ano: 2000 },
  { titulo: "Superbad", genero: "Comédia", ano: 2007 },
  { titulo: "Gente Grande", genero: "Comédia", ano: 2010 },
  { titulo: "Debi & Lóide", genero: "Comédia", ano: 1994 },
  { titulo: "O Máskara", genero: "Comédia", ano: 1994 },
  { titulo: "Ace Ventura", genero: "Comédia", ano: 1994 },
  { titulo: "Zohan: Um Agente Bom de Corte", genero: "Comédia", ano: 2008 },
  { titulo: "Click", genero: "Comédia", ano: 2006 },

  // ACAO (10)
  { titulo: "Velozes e Furiosos", genero: "Ação", ano: 2001 },
  { titulo: "John Wick", genero: "Ação", ano: 2014 },
  { titulo: "Mad Max: Estrada da Fúria", genero: "Ação", ano: 2015 },
  { titulo: "Gladiador", genero: "Ação", ano: 2000 },
  { titulo: "Missão Impossível", genero: "Ação", ano: 1996 },
  { titulo: "Matrix", genero: "Ação", ano: 1999 },
  { titulo: "Duro de Matar", genero: "Ação", ano: 1988 },
  { titulo: "Homem de Ferro", genero: "Ação", ano: 2008 },
  { titulo: "Os Vingadores", genero: "Ação", ano: 2012 },
  { titulo: "Pantera Negra", genero: "Ação", ano: 2018 },

  // ANIMACAO (10)
  { titulo: "Toy Story", genero: "Animação", ano: 1995 },
  { titulo: "O Rei Leão", genero: "Animação", ano: 1994 },
  { titulo: "Frozen", genero: "Animação", ano: 2013 },
  { titulo: "Shrek", genero: "Animação", ano: 2001 },
  { titulo: "Procurando Nemo", genero: "Animação", ano: 2003 },
  { titulo: "Divertida Mente", genero: "Animação", ano: 2015 },
  { titulo: "Os Incríveis", genero: "Animação", ano: 2004 },
  { titulo: "Moana", genero: "Animação", ano: 2016 },
  { titulo: "Up: Altas Aventuras", genero: "Animação", ano: 2009 },
  { titulo: "Encanto", genero: "Animação", ano: 2021 },

  // AVENTURA (10)
  { titulo: "Indiana Jones e os Caçadores da Arca Perdida", genero: "Aventura", ano: 1981 },
  { titulo: "Jurassic Park", genero: "Aventura", ano: 1993 },
  { titulo: "Piratas do Caribe: A Maldição do Pérola Negra", genero: "Aventura", ano: 2003 },
  { titulo: "O Senhor dos Anéis: A Sociedade do Anel", genero: "Aventura", ano: 2001 },
  { titulo: "Avatar", genero: "Aventura", ano: 2009 },
  { titulo: "As Crônicas de Nárnia", genero: "Aventura", ano: 2005 },
  { titulo: "Jumanji", genero: "Aventura", ano: 1995 },
  { titulo: "A Múmia", genero: "Aventura", ano: 1999 },
  { titulo: "King Kong", genero: "Aventura", ano: 2005 },
  { titulo: "Viagem ao Centro da Terra", genero: "Aventura", ano: 2008 }
]
function filtrarFilmes(genero) {
    const filmesFiltrados = filmes.filter((filme) => {
        return filme.genero === genero;
    })
    filmesFiltrados.forEach((filme) => {
        divListaFilme.innerHTML += `<li><p>${filme.titulo}</br> ${filme.sinopse} <br> <i>${filme.genero}</i></li>`
    })
}

botoesGenero.forEach((botao) => {
    botao.addEventListener("click", () => {
        const genero = botao.dataset["data-genero"]
        filtrarFilmes(genero)
    })
})