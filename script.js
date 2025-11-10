// Variável para armazenar dados em memória
let dadosArmazenados = null;

// Modo escuro
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('change', function() {
    if (this.checked) {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
});

// Modal
function abrirModal() {
    if (dadosArmazenados) {
        mostrarDados();
    } else {
        document.getElementById('formulario').classList.remove('hidden');
        document.getElementById('dadosSalvos').classList.add('hidden');
    }
    document.getElementById('modal').style.display = 'block';
    document.getElementById('modal-overlay').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
    document.getElementById('modal-overlay').style.display = 'none';
}

// Máscaras
function mascaraCpf(campo) {
    let v = campo.value.replace(/\D/g, "");
    if (v.length > 3) v = v.slice(0,3) + '.' + v.slice(3);
    if (v.length > 7) v = v.slice(0,7) + '.' + v.slice(7);
    if (v.length > 11) v = v.slice(0,11) + '-' + v.slice(11);
    campo.value = v.slice(0,14);
}

function mascaraTelefone(campo) {
    let v = campo.value.replace(/\D/g, "");
    if (v.length > 0) v = '(' + v;
    if (v.length > 3) v = v.slice(0,3) + ') ' + v.slice(3);
    if (v.length > 6) v = v.slice(0,6) + ' ' + v.slice(6);
    if (v.length > 11) v = v.slice(0,11) + '-' + v.slice(11);
    campo.value = v.slice(0,16);
}

function mascaraRg(campo) {
    let v = campo.value.replace(/\D/g, "");
    if (v.length > 2) v = v.slice(0,2) + '.' + v.slice(2);
    if (v.length > 6) v = v.slice(0,6) + '.' + v.slice(6);
    if (v.length > 10) v = v.slice(0,10) + '-' + v.slice(10);
    campo.value = v.slice(0,12);
}

// Salvar dados
function salvarDados(event) {
    event.preventDefault();
    
    const dados = {
        nome: document.getElementById('nome').value,
        endereco: document.getElementById('endereco').value,
        telefone: document.getElementById('telefone').value,
        cpf: document.getElementById('cpf').value,
        idade: document.getElementById('idade').value,
        rg: document.getElementById('rg').value
    };

    dadosArmazenados = dados;
    mostrarDados();
    alert('Dados salvos com sucesso!');
}

// Mostrar dados salvos
function mostrarDados() {
    document.getElementById('exibir-nome').textContent = dadosArmazenados.nome;
    document.getElementById('exibir-endereco').textContent = dadosArmazenados.endereco;
    document.getElementById('exibir-telefone').textContent = dadosArmazenados.telefone;
    document.getElementById('exibir-cpf').textContent = dadosArmazenados.cpf;
    document.getElementById('exibir-idade').textContent = dadosArmazenados.idade;
    document.getElementById('exibir-rg').textContent = dadosArmazenados.rg;

    document.getElementById('formulario').classList.add('hidden');
    document.getElementById('dadosSalvos').classList.remove('hidden');
}

// Voltar para formulário
function voltarFormulario() {
    document.getElementById('nome').value = dadosArmazenados.nome;
    document.getElementById('endereco').value = dadosArmazenados.endereco;
    document.getElementById('telefone').value = dadosArmazenados.telefone;
    document.getElementById('cpf').value = dadosArmazenados.cpf;
    document.getElementById('idade').value = dadosArmazenados.idade;
    document.getElementById('rg').value = dadosArmazenados.rg;

    document.getElementById('formulario').classList.remove('hidden');
    document.getElementById('dadosSalvos').classList.add('hidden');
}

// Limpar dados
function limparDados() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
        dadosArmazenados = null;
        document.getElementById('nome').value = '';
        document.getElementById('endereco').value = '';
        document.getElementById('telefone').value = '';
        document.getElementById('cpf').value = '';
        document.getElementById('idade').value = '';
        document.getElementById('rg').value = '';

        document.getElementById('formulario').classList.remove('hidden');
        document.getElementById('dadosSalvos').classList.add('hidden');

        alert('Dados removidos com sucesso!');
    }
}