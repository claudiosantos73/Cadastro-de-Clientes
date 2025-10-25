// Array para armazenar pacientes
let pacientes = JSON.parse(localStorage.getItem('pacientes')) || [];
let editIndex = -1;

// Máscaras de entrada
const cpfInput = document.getElementById('cpf');
cpfInput.addEventListener('input', () => cpfInput.value = formatarCPF(cpfInput.value));

const telefoneInput = document.getElementById('telefone');
telefoneInput.addEventListener('input', () => telefoneInput.value = formatarTelefone(telefoneInput.value));

const cepInput = document.getElementById('cep');
cepInput.addEventListener('input', () => cepInput.value = formatarCEP(cepInput.value));

function formatarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4').slice(0, 14);
}

function formatarTelefone(tel) {
    tel = tel.replace(/\D/g, '');
    return tel.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3').slice(0, 15);
}

function formatarCEP(cep) { 
    cep = cep.replace(/\D/g, '');
    return cep.replace(/(\d{5})(\d{3})/, '$1-$2').slice(0, 9);
}

// Função para salvar paciente
document.getElementById('formPaciente').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!validarFormulario()) return;

    const paciente = {
        nome: document.getElementById('nome').value,
        cpf: document.getElementById('cpf').value,
        dataNascimento: document.getElementById('dataNascimento').value,
        genero: document.getElementById('genero').value,
        telefone: document.getElementById('telefone').value,
        email: document.getElementById('email').value,
        rua: document.getElementById('rua').value,
        numero: document.getElementById('numero').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value.toUpperCase(),
        cep: document.getElementById('cep').value,
        planoSaude: document.getElementById('planoSaude').value,
        observacoes: document.getElementById('observacoes').value
    };

    if (editIndex === -1) {
        pacientes.push(paciente);
    } else {
        if (confirm('Deseja atualizar este paciente?')) {
            pacientes[editIndex] = paciente;
            editIndex = -1;
            document.getElementById('btnSalvar').textContent = 'Salvar';
            document.getElementById('btnCancelar').style.display = 'none';
        } else {
            return;
        }
    }

    localStorage.setItem('pacientes', JSON.stringify(pacientes));
    limparFormulario();
    atualizarTabela();
});

// Validação básica
function validarFormulario() {
    const email = document.getElementById('email').value;
    const cpf = document.getElementById('cpf').value.replace(/\D/g, '');
    const cep = document.getElementById('cep').value.replace(/\D/g, '');

    if (!email.match(/^\S+@\S+\.\S+$/)) {
        alert('E-mail inválido!');
        return false;
    }
    if (cpf.length !== 11) {
        alert('CPF deve ter 11 dígitos!');
        return false;
    }
    if (cep.length !== 8) {
        alert('CEP deve ter 8 dígitos!');
        return false;
    }
    return true;
}

// Limpar formulário
function limparFormulario() {
    document.getElementById('formPaciente').reset();
    editIndex = -1;
    document.getElementById('btnSalvar').textContent = 'Salvar';
    document.getElementById('btnCancelar').style.display = 'none';
}

// Atualizar tabela
function atualizarTabela(filtro = '') {
    const corpoTabela = document.getElementById('corpoTabela');
    corpoTabela.innerHTML = '';

    const pacientesFiltrados = pacientes.filter(p => 
        p.nome.toLowerCase().includes(filtro.toLowerCase()) || 
        p.cpf.includes(filtro)
    );
    
    // Usar array filtrado para exibir resultados
    pacientesFiltrados.forEach((paciente, index) => { // Usar índice do array filtrado
        const endereco = `${paciente.rua}, ${paciente.numero} - ${paciente.bairro}, ${paciente.cidade}/${paciente.estado} - ${paciente.cep}`;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${paciente.nome}</td>
            <td>${paciente.cpf}</td>
            <td>${paciente.dataNascimento}</td>
            <td>${paciente.genero}</td>
            <td>${paciente.telefone}</td>
            <td>${paciente.email}</td>
            <td>${endereco}</td>
            <td>${paciente.planoSaude || 'Nenhum'}</td>
            <td>${paciente.observacoes || 'Nenhuma'}</td>
            <td>
                <button onclick="editarPaciente(${index})">Editar</button>
                <button onclick="excluirPaciente(${index})">Excluir</button>
            </td>
        `;
        corpoTabela.appendChild(tr);
    });
}

// Editar paciente
function editarPaciente(index) {
    const paciente = pacientes[index];
    document.getElementById('nome').value = paciente.nome;
    document.getElementById('cpf').value = paciente.cpf;
    document.getElementById('dataNascimento').value = paciente.dataNascimento;
    document.getElementById('genero').value = paciente.genero;
    document.getElementById('telefone').value = paciente.telefone;
    document.getElementById('email').value = paciente.email;
    document.getElementById('rua').value = paciente.rua;
    document.getElementById('numero').value = paciente.numero;
    document.getElementById('bairro').value = paciente.bairro;
    document.getElementById('cidade').value = paciente.cidade;
    document.getElementById('estado').value = paciente.estado;
    document.getElementById('cep').value = paciente.cep;
    document.getElementById('planoSaude').value = paciente.planoSaude;
    document.getElementById('observacoes').value = paciente.observacoes;
    
    editIndex = index;
    document.getElementById('btnSalvar').textContent = 'Atualizar';
    document.getElementById('btnCancelar').style.display = 'inline';
}

// Excluir paciente
function excluirPaciente(index) {
    if (confirm('Deseja excluir este paciente?')) {
        pacientes.splice(index, 1);
        localStorage.setItem('pacientes', JSON.stringify(pacientes));
        atualizarTabela();
    }
}

// Cancelar edição
document.getElementById('btnCancelar').addEventListener('click', limparFormulario);

// Busca em tempo real
document.getElementById('busca').addEventListener('input', function() {
    atualizarTabela(this.value);
});

// Carregar tabela ao iniciar
atualizarTabela();