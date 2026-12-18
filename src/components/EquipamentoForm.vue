<script setup>
import { ref } from 'vue'

const props = defineProps({
  equipamento: {
    type: Object,
    default: null
  },
  erro: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['salvar', 'cancelar'])

const form = ref({
  nome: props.equipamento?.nome ?? '',
  tipo: props.equipamento?.tipo ?? 'BOMBA',
  dataInstalacao: props.equipamento?.dataInstalacao ?? '',
  status: props.equipamento?.status ?? 'OPERACIONAL'
})

function enviar() {
  emit('salvar', {
    ...form.value,
    dataInstalacao: form.value.dataInstalacao || null
  })
}
</script>

<template>
  <form class="form" @submit.prevent="enviar">
    <h2>{{ equipamento ? 'Editar equipamento' : 'Novo equipamento' }}</h2>

    <label>
      Nome
      <input v-model="form.nome" type="text" />
    </label>

    <label>
      Tipo
      <select v-model="form.tipo">
        <option value="BOMBA">Bomba</option>
        <option value="PAINEL">Painel</option>
        <option value="TUBULACAO">Tubulação</option>
      </select>
    </label>

    <label>
      Data de instalação
      <input v-model="form.dataInstalacao" type="date" />
    </label>

    <label>
      Status
      <select v-model="form.status">
        <option value="OPERACIONAL">Operacional</option>
        <option value="MANUTENCAO_NECESSARIA">Manutenção Necessária</option>
        <option value="CRITICO">Crítico</option>
      </select>
    </label>

    <p v-if="erro" class="erro">{{ erro }}</p>

    <div class="botoes">
      <button type="submit" class="salvar">Salvar</button>
      <button type="button" @click="emit('cancelar')">Cancelar</button>
    </div>
  </form>
</template>

<style scoped>
.form h2 {
  margin: 0 0 16px;
  font-size: 20px;
}

label {
  display: block;
  margin-bottom: 10px;
  font-size: 14px;
}

input,
select {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
}

.botoes {
  display: flex;
  gap: 8px;
}

button {
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.salvar {
  background: #1565c0;
  border-color: #1565c0;
  color: #fff;
}

.erro {
  color: #b71c1c;
  font-size: 14px;
}
</style>
