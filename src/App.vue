<script setup>
import { ref, computed, onMounted } from 'vue'
import { listarEquipamentos } from './services/api'
import EquipamentoCard from './components/EquipamentoCard.vue'

const equipamentos = ref([])
const busca = ref('')
const erro = ref('')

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

onMounted(carregar)
</script>

<template>
  <main class="container">
    <h1>Lode Manutenções</h1>

    <input v-model="busca" type="text" class="busca" placeholder="Buscar equipamento pelo nome..." />

    <p v-if="erro" class="erro">{{ erro }}</p>
    <p v-else-if="equipamentos.length === 0">Nenhum equipamento cadastrado.</p>
    <p v-else-if="equipamentosFiltrados.length === 0">Nenhum equipamento encontrado para "{{ busca }}".</p>

    <div class="lista">
      <EquipamentoCard
        v-for="equipamento in equipamentosFiltrados"
        :key="equipamento.id"
        :equipamento="equipamento"
      />
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 16px;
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
