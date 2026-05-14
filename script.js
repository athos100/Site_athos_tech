//const pesquisarbnt = document.getElementById("pesquisar");

// pesquisarbnt.addEventListener('click', function() {
//     alert('Botão de pesquisa clicado!');
// });
document.addEventListener('DOMContentLoaded', function () {
    const botaoAdicionar = document.getElementById("adicionarProduto");
    const tabela = document.getElementById("tabelaprodutos");

    tabela.addEventListener('mouseenter',function(){
        tabela.style.backgroundColor = '#b84242ff';
    });
    tabela.addEventListener('mouseout',function(){
        tabela.style.backgroundColor = 'black';
        tabela.style.color = 'white';
    });


    botaoAdicionar.addEventListener('click', function () {
        const nomeProduto = document.getElementById("nomeProduto").value;
        const qtdeProduto = document.getElementById("quantidadeProduto").value;
        const precoProduto = document.getElementById("precoProduto").value;

        const novaLinha = tabela.insertRow();
        const celulaNome = novaLinha.insertCell(0);
        const celulaQuantidade = novaLinha.insertCell(1);
        const celulaPreco = novaLinha.insertCell(2);

        celulaNome.textContent = nomeProduto;
        celulaQuantidade.textContent = qtdeProduto;
        celulaPreco.textContent = precoProduto;
    })

});
document.addEventListener('DOMContentLoaded', () => {
    carregarProdutos();
});

async function carregarProdutos() {
    const produtosDiv = document.querySelector('.produtos');

    try {
        const resposta = await fetch('https://fakestoreapiserver.reactbd.org/api/products');
        const data = await resposta.json();

        let produtos = [];

        if (Array.isArray(data)) {
            produtos = data;
        }
        else if (Array.isArray(data.products)) {
            produtos = data.products;
        }
        else if (Array.isArray(data.data)) {
            produtos = data.data;
        }
        else {
            throw new Error('Formato de API desconhecido');
        }

        produtosDiv.innerHTML = produtos.map(p => `
            <div class="card">
                <img src="${p.image}" alt="${p.title}">
                <h4>${p.title}</h4>
                <p>R$ ${p.price}</p>
            </div>
        `).join('');

    } catch (erro) {
        console.error('Erro ao buscar produtos:', erro.message);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const abrirMenu = document.getElementById('abrirMenu');
    const fecharMenu = document.getElementById('fecharMenu');
    const menu = document.getElementById('menuLateral');
    const overlay = document.getElementById('overlay');

    abrirMenu.addEventListener('click', () => {
        menu.classList.add('ativo');
        overlay.classList.add('ativo');
    });

    fecharMenu.addEventListener('click', fechar);
    overlay.addEventListener('click', fechar);

    function fechar() {
        menu.classList.remove('ativo');
        overlay.classList.remove('ativo');
    }
});






