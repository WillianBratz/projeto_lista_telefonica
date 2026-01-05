const form = document.getElementById('form-listTele');
const contato = [];
const telefone = [];
let Registros = '';


form.addEventListener('submit', function(e) {
    e.preventDefault();
    adicionaRegistro();
    atualizarTabela();
});

function adicionaRegistro() {
    const inputNomeContato = document.getElementById('contato-nome');
    const inputTelefoneContato = document.getElementById('contato-telefone');

if (telefone.includes(inputTelefoneContato.value)) {
    let index = telefone.indexOf(inputTelefoneContato.value);

    if (contato[index] === inputNomeContato.value) {
        alert(`O contato "${inputNomeContato.value}" com este número já foi registrado!`);
    } else {
        alert(`O número ${inputTelefoneContato.value} já está cadastrado para "${contato[index]}".`);
    }
} else {
    contato.push(inputNomeContato.value);
    telefone.push(inputTelefoneContato.value);

    let Registro = '<tr>';
    Registro += `<td>${inputNomeContato.value}</td>`;
    Registro += `<td>${inputTelefoneContato.value}</td>`;
    Registro += '</tr>';

    Registros += Registro;

    inputNomeContato.value = '';
    inputTelefoneContato.value = '';
}}

function atualizarTabela(){
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = Registros;
};