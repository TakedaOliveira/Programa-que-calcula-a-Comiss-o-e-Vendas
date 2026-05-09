import {calculaComissao} from './calculaComissao.js'
import {verificaComissao} from './verificaComissao.js'

const numero = 8000
const verificandoComissao = verificaComissao(numero)
console.log(verificandoComissao)

const calculandoComissao = calculaComissao(numero, calculandoComissao)

console.log(`O valor das vendas é ${numero}, e o valor da comissão é ${calculaOutro}`)