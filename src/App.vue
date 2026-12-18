<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  listarEquipamentos,
  criarEquipamento,
  atualizarEquipamento,
  alterarStatus,
  excluirEquipamento
} from './services/api'
import EquipamentoCard from './components/EquipamentoCard.vue'
import EquipamentoForm from './components/EquipamentoForm.vue'

const equipamentos = ref([])
const busca = ref('')
const erro = ref('')

const mostrarForm = ref(false)
const equipamentoEditando = ref(null)
const erroForm = ref('')

const equipamentosFiltrados = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  return equipamentos.value.filter((e) => e.nome.toLowerCase().includes(termo))
})

async function carregar() {
  try {
    equipamentos.value = await listarEquipamentos()
    erro.value = ''
  } catch (e) {
    erro.value = 'Não foi possível carregar os equipamentos.'
  }
}

function abrirNovo() {
  equipamentoEditando.value = null
  erroForm.value = ''
  mostrarForm.value = true
}

function abrirEdicao(equipamento) {
  equipamentoEditando.value = equipamento
  erroForm.value = ''
  mostrarForm.value = true
}

function fecharForm() {
  mostrarForm.value = false
  equipamentoEditando.value = null
}

async function salvar(dados) {
  try {
    if (equipamentoEditando.value) {
      await atualizarEquipamento(equipamentoEditando.value.id, dados)
    } else {
      await criarEquipamento(dados)
    }
    fecharForm()
    await carregar()
  } catch (e) {
    erroForm.value = e.message
  }
}

async function trocarStatus(equipamento, novoStatus) {
  try {
    await alterarStatus(equipamento.id, novoStatus)
    await carregar()
  } catch (e) {
    erro.value = e.message
  }
}

async function excluir(equipamento) {
  try {
    await excluirEquipamento(equipamento.id)
    await carregar()
  } catch (e) {
    erro.value = e.message
  }
}

function fecharComEsc(evento) {
  if (evento.key === 'Escape' && mostrarForm.value) fecharForm()
}

onMounted(() => {
  carregar()
  window.addEventListener('keydown', fecharComEsc)
})

onUnmounted(() => {
  window.removeEventListener('keydown', fecharComEsc)
})
</script>

<template>
  <header class="cabecalho">
    <h1>Lode Manutenções</h1>
  </header>

  <main class="container">
    <div class="topo">
      <h2>Equipamentos</h2>
      <button class="novo" @click="abrirNovo">+ Novo equipamento</button>
    </div>

    <div v-if="mostrarForm" class="modal-fundo" @click.self="fecharForm">
      <div class="modal">
        <EquipamentoForm
          :key="equipamentoEditando ? equipamentoEditando.id : 'novo'"
          :equipamento="equipamentoEditando"
          :erro="erroForm"
          @salvar="salvar"
          @cancelar="fecharForm"
        />
      </div>
    </div>

    <input v-model="busca" type="text" class="busca" placeholder="Buscar equipamento pelo nome..." />

    <p v-if="erro" class="erro">{{ erro }}</p>
    <p v-else-if="equipamentos.length === 0">Nenhum equipamento cadastrado.</p>
    <p v-else-if="equipamentosFiltrados.length === 0">Nenhum equipamento encontrado para "{{ busca }}".</p>

    <div class="lista">
      <EquipamentoCard
        v-for="equipamento in equipamentosFiltrados"
        :key="equipamento.id"
        :equipamento="equipamento"
        @editar="abrirEdicao"
        @alterar-status="trocarStatus"
        @excluir="excluir"
      />
    </div>
  </main>
</template>

<style scoped>
.cabecalho {
  background: #820ad1;
  color: #fff;
  padding: 18px 16px;
}

.cabecalho h1 {
  max-width: 968px;
  margin: 0 auto;
  font-size: 24px;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 16px;
}

.topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.topo h2 {
  margin: 0;
}

.novo {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  background: #1565c0;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.modal-fundo {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10;
}

.modal {
  width: 100%;
  max-width: 420px;
  max-height: 100%;
  overflow-y: auto;
  padding: 24px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}

.busca {
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 15px;
}

.lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.erro {
  color: #b71c1c;
}
</style>
