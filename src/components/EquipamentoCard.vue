<script setup>
defineProps({
  equipamento: {
    type: Object,
    required: true
  }
})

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

function formatarData(data) {
  if (!data) return '-'
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}
</script>

<template>
  <div class="card">
    <h3>{{ equipamento.nome }}</h3>
    <p><strong>Tipo:</strong> {{ tipos[equipamento.tipo] }}</p>
    <p><strong>Instalação:</strong> {{ formatarData(equipamento.dataInstalacao) }}</p>
    <p><strong>Status:</strong> {{ statusTexto[equipamento.status] }}</p>
  </div>
</template>

<style scoped>
.card {
  background: #fff;
  border-radius: 8px;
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
</style>
