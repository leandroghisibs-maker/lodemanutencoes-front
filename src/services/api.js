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

export function criarEquipamento(dados) {
  return fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  }).then(tratarResposta)
}

export function alterarStatus(id, status) {
  return fetch(`${API_URL}/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  }).then(tratarResposta)
}

export function excluirEquipamento(id) {
  return fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(tratarResposta)
}

export function atualizarEquipamento(id, dados) {
  return fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  }).then(tratarResposta)
}
