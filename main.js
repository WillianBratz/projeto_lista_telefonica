//verificação no submit
addEventListener('submit', function(e) {
    e.preventDefault();

    //constantes
    const nam = document.getElementById('name');
    const num = document.getElementById('telefone');
    const emai = document.getElementById('email');
    const tbody = document.getElementById('body1');
    const completo = nomeCompleto(nam.value);
    
    //criando novas linhas e colunas
    const linha = document.createElement("tr");
    const coluna1 = document.createElement("td");
    const coluna2 = document.createElement("td");
    const coluna3 = document.createElement("td");


    //incorretos
    const msnErrorNome = document.getElementById('incompleto1');
    const msnErrorNumero = document.getElementById('incompleto2');

    //verificação se o nome está completo ou n
    if (!completo) {
        msnErrorNome.style.display= 'block'; return;
    } else {
        msnErrorNome.style.display= 'none'; 
    };

    //verificação se o numero de telefone está entre 8 e 12 numeros
    if (!numIsAlright(num.value)){
        msnErrorNumero.style.display='block'; return;
    } else {
        msnErrorNumero.style.display= 'none'
    };


    //juntando colunas em uma linha
    function juntandoTd(linha,c1,c2,c3, nome, telefone, email, tbody) {
        c1.innerText = nome;
        c2.innerText = telefone;
        c3.innerText = email;

        linha.appendChild(c1);
        linha.appendChild(c2);
        linha.appendChild(c3);
        tbody.appendChild(linha);
    };

    //adicionando as linhas
    juntandoTd(linha,coluna1,coluna2,coluna3, nam.value, num.value, emai.value,tbody);

    nam.value = '';
    num.value = '';
    emai.value = '';

});

//verificação se o nome está completo
function nomeCompleto(name){
    const separado = name.trim().split(" ");
    return separado.length >= 2;
};

//verificação se o numero de telefone está entre 8 e 12 numeros
function numIsAlright(num){
    const separado = num.length;
    return separado >= 8 && separado <= 12;
};
function atualizarTabela(){
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = Registros;
};