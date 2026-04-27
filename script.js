const SUPABASE_URL = '`SUPABASE_URL`';
const SUPABASE_KEY = 'SUPABASE_KEY';

const HEADERS = {
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation' // Importante para receber o ID de volta no INSERT
};

async function obterDadosPorCep(cep) {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();
    return data.erro ? null : data;
};

async function cadastrarClienteComEndereco(nome, telefone, cep) {
    const dadosEndereco = await obterDadosPorCep(cep);
    if (!dadosEndereco) return console.error("CEP inválido");

    // 1. Inserir Cliente
    const resCliente = await fetch(`${SUPABASE_URL}/rest/v1/clientes`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ nome, telefone })
    });
    const [cliente] = await resCliente.json();

    // 2. Inserir Endereço usando o ID do cliente
    await fetch(`${SUPABASE_URL}/rest/v1/enderecos_clientes`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
            cliente_id: cliente.id,
            cep: dadosEndereco.cep,
            rua: dadosEndereco.logradouro,
            bairro: dadosEndereco.bairro,
            cidade: dadosEndereco.localidade
        })
    });
    
    console.log("Cadastro completo!");
}; 

async function criarAgendamento(clienteId, servico, data) {
    const url = `${SUPABASE_URL}/rest/v1/agendamentos`;

    const corpoDaRequisicao = {
        cliente_id: clienteId,
        servico: servico,
        data: data // Formato sugerido: "2026-04-30T14:00:00"
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify(corpoDaRequisicao)
        });

        if (response.ok) {
            console.log(` Agendamento de "${servico}" criado com sucesso!`);
        } else {
            const erro = await response.json();
            console.error(" Erro ao criar agendamento:", erro);
        }
    } catch (error) {
        console.error(" Erro na comunicação com o servidor:", error);
    }
};

async function listarAgendamentos(servico = null) {
    let url = `${SUPABASE_URL}/rest/v1/agendamentos?select=*`;
    
    if (servico) {
        url += `&servico=eq.${servico}`;
    }

    const response = await fetch(url, { headers: HEADERS });
    const dados = await response.json();
    console.table(dados);
}; 

async function removerAgendamentosAntigos() {
    const hoje = new Date().toISOString();
    
    
    const url = `${SUPABASE_URL}/rest/v1/agendamentos?data=lt.${hoje}`;

    const response = await fetch(url, {
        method: 'DELETE',
        headers: HEADERS
    });

    if (response.ok) console.log("Registros antigos removidos.");
};

