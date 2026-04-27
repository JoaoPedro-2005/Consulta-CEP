const btnBuscar = document.getElementById('btnBuscar');
const cepInput = document.getElementById('cepInput');
const resultado = document.getElementById('resultado');

// Permitir apenas números
cepInput.addEventListener('input', function() {
    if (isNaN(this.value)) {
        this.value = this.value.slice(0, -1);
    }
});

async function buscarCEP() {
    const cep = cepInput.value;
    
    // Validação simples
    if (cep.length !== 8) {
        resultado.innerHTML = '<p class="erro">CEP deve ter 8 dígitos</p>';
        return;
    }
    
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await response.json();
        
        if (dados.erro) {
            resultado.innerHTML = '<p class="erro">CEP não encontrado</p>';
            return;
        }
        
        resultado.innerHTML = `
            <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
            <p><strong>Bairro:</strong> ${dados.bairro}</p>
            <p><strong>Cidade:</strong> ${dados.localidade}</p>
            <p><strong>UF:</strong> ${dados.uf}</p>
        `;
        
    } catch (error) {
        resultado.innerHTML = '<p class="erro">Erro ao buscar CEP</p>';
    }
}

btnBuscar.addEventListener('click', buscarCEP);
