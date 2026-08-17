async function consultar() {
    const input = document.getElementById('cep')
    const cep = input.value

    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const endereco = await response.json()

    console.log(endereco)
}