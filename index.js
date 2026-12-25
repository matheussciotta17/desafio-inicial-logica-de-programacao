//Desafio Inicial da DIO - Classificador de Nivel de Heroi

//Nome e xp do heroi
let nomeDoHeroi = "Link"
let xpAcumulado = 1000
let inimigosDerrotados = 50
let classeDoHeroi = ""

//Inimigos derrotados viram xp
for(let i = 0; i<inimigosDerrotados; i++ ){
    xpAcumulado += 20
}

//Classficador do heroi
switch(true) {
    case (xpAcumulado <= 1000):
        classeDoHeroi = "Ferro"
        break
    case (xpAcumulado <= 2000):
        classeDoHeroi = "Bronze"
        break
    case (xpAcumulado <= 5000):
        classeDoHeroi = "Prata"
        break
    case (xpAcumulado <= 7000):
        classeDoHeroi = "Ouro"
        break
    case (xpAcumulado <= 8000):
        classeDoHeroi = "Platina"
        break
    case (xpAcumulado <= 9000):
        classeDoHeroi = "Ascendente"
        break
    case (xpAcumulado <= 10000):
        classeDoHeroi = "Imortal"
        break
    case (xpAcumulado >= 10001):
        classeDoHeroi = "Radiante"
        break
}
  
//Output de Saida
console.log("O heroi de nome " + nomeDoHeroi + " esta no nivel de " + classeDoHeroi)