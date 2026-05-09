export  function verificaComissao(vendas){
    if(vendas < 5000)
    {
        return 0.05
    }
    if(vendas >= 5000 && vendas <= 10000)
    {
        return 0.07
    }
    if(vendas > 10000)
    {
        return 0.1
    }
}