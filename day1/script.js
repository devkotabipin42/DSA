let prompt = require('prompt-sync')()

let age = Number(prompt('enter your age'))
console.log(typeof age)
console.log(`age ${age}`)

//cont = 100
//cont = 89

//temp = cont // temp = 100

let a = 10
let b = 20

console.log(a)
console.log(b);

let temp = a
a = b
b = temp
console.log(a);
console.log(b);
//.........................
let aa = 10
let bb = 20
console.log(a, b)

aa = aa + bb
bb = aa - bb
aa = aa - bb

console.log(aa, bb)

////////////////////////////////
{
  let a = 10
  let b = 20

  console.log(a,b)

  [a,b] = [b,a]
  console.log(a,b)
}

function swapNumbers(a,b){
  let temp = a
  a= b
  b=temp
  return[a,b]
}
swapNumbers(10,20)



function calculateCompoundInterest(P, r, t, n) {
    const A = P * Math.pow((1+r/n),n*t);
    return (A-P).toFixed(2)
}

module.exports = { calculateCompoundInterest };