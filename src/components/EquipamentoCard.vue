<script setup>
import { ref } from 'vue'

defineProps({
  equipamento: {
    type: Object,
    required: true
  }
})

defineEmits(['editar', 'alterar-status', 'excluir'])

const confirmandoExclusao = ref(false)

const tipos = {
  BOMBA: 'Bomba',
  PAINEL: 'Painel',
  TUBULACAO: 'Tubulação'
}

const statusTexto = {
  OPERACIONAL: 'Operacional',
  MANUTENCAO_NECESSARIA: 'Manutenção Necessária',
  CRITICO: 'Crítico'
}

const statusClasse = {
  OPERACIONAL: 'operacional',
  MANUTENCAO_NECESSARIA: 'manutencao',
  CRITICO: 'critico'
}

function formatarData(data) {
  if (!data) return '-'
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}
</script>

<template>
  <div class="card" :class="statusClasse[equipamento.status]">
    <h3>{{ equipamento.nome }}</h3>
    <p><strong>Tipo:</strong> {{ tipos[equipamento.tipo] }}</p>
    <p><strong>Instalação:</strong> {{ formatarData(equipamento.dataInstalacao) }}</p>
    <span class="status">{{ statusTexto[equipamento.status] }}</span>

    <select
      class="troca-status"
      :value="equipamento.status"
      @change="$emit('alterar-status', equipamento, $event.target.value)"
    >
      <option v-for="(texto, valor) in statusTexto" :key="valor" :value="valor">{{ texto }}</option>
    </select>

    <div class="acoes" v-if="!confirmandoExclusao">
      <button @click="$emit('editar', equipamento)">Editar</button>
      <button @click="confirmandoExclusao = true">Excluir</button>
    </div>
    <div class="acoes" v-else>
      <button class="perigo" @click="$emit('excluir', equipamento)">Confirmar exclusão</button>
      <button @click="confirmandoExclusao = false">Cancelar</button>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #fff;
  border-radius: 8px;
  border-left: 6px solid #999;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
}

.card h3 {
  margin: 0 0 10px;
}

.card p {
  margin: 4px 0;
  font-size: 14px;
}

.status {
  display: inline-block;
  margin-top: 10px;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  color: #fff;
  background: #999;
}

.troca-status {
  display: block;
  width: 100%;
  margin-top: 12px;
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 13px;
}

.acoes .perigo {
  background: #c62828;
  border-color: #c62828;
  color: #fff;
}

.acoes {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.acoes button {
  padding: 5px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background: #fff;
  font-size: 13px;
  cursor: pointer;
}

.operacional {
  border-left-color: #2e7d32;
}
.operacional .status {
  background: #2e7d32;
}

.manutencao {
  border-left-color: #f9a825;
}
.manutencao .status {
  background: #f9a825;
  color: #222;
}

.critico {
  border-left-color: #c62828;
}
.critico .status {
  background: #c62828;
}
</style>
