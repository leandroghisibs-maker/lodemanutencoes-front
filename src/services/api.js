const API_URL = 'http://localhost:8080/equipamentos'

async function tratarResposta(resposta) {
  if (!resposta.ok) {
    let mensagem = 'Erro ao comunicar com o servidor'
    try {
      const corpo = await resposta.json()
      if (corpo.erro) mensagem = corpo.erro
    } catch (e) {
      // resposta sem corpo, mantém a mensagem padrão
    }
    throw new Error(mensagem)
  }
  if (resposta.status === 204) return null
  return resposta.json()
}

export function listarEquipamentos() {
  return fetch(API_URL).then(tratarResposta)
}
