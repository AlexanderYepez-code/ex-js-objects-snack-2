console.log("ciao mondo");      

function quadrato (n) {
    return n**2

}

console.log(quadrato(5))


const somma = (a,b) => a+b


function contatore () {
    let contatore = 0
    return contatore++
}

const conta = contatore()

console.log(conta());
console.log(conta());
console.log(conta());
console.log(conta());   
console.log(conta());