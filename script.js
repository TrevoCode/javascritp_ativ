let vendas = []
let contadorID = 1

function cadastrarVenda() {

    let vendedor = document.getElementById("vendedor").value
    let valor = document.getElementById("valor").value



    if (vendedor === "" || valor === "") {
        alert("preencha todos os campos!")
        return
    }

    valor = parseFloat(valor)

    if (isNaN(valor)) {
        alert("digite um valor valido")
        return
    }

    let desconto = valor * 0.10
    let valorFinal = valor - desconto

let data = new Date().toLocaleString()

    let venda = {

        id: contadorID++,
        vendedor: vendedor,
        valor: valor,
        valorFinal: valorFinal,
        data: data,

    }

    vendas.push(venda)

    document.getElementById("vendedor").value = ""
    document.getElementById("valor").value = ""


    atualizarTabela()
}

function atualizarTabela() {

    let tabela = document.getElementById("tabelaVendas")
    tabela.innerHTML = ""
    vendas.forEach((venda, index) => {
        tabela.innerHTML += `
<tr>
<td>${venda.id}</td>
<td>${venda.vendedor}</td>
<td>${venda.valor}</td>
<td>${venda.valorFinal}</td>
<td>${venda.data}</td>
<td>
<button onclick="removerItem(${index})">Remover</button>
</td>
</tr>
`
    })

}

function removerItem(index) {
    vendas.splice(index, 1)
    atualizarTabela()
}

function removerUltimo() {


    if (vendas.length === 0) {
        alert("não há vendas para remover")
        return
    }

    vendas.pop()
    atualizarTabela()
}
function limparTudo() {

    if (vendas.length === 0) {
        alert("A lista já está vazia")
        return
    }

    vendas = []
    atualizarTabela()

}
