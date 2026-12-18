<script setup>
import { ref, onMounted } from 'vue'
import { listarEquipamentos } from './services/api'
import EquipamentoCard from './components/EquipamentoCard.vue'

const equipamentos = ref([])
const erro = ref('')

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

    <p v-if="erro" class="erro">{{ erro }}</p>
    <p v-else-if="equipamentos.length === 0">Nenhum equipamento cadastrado.</p>

    <div class="lista">
      <EquipamentoCard
        v-for="equipamento in equipamentos"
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

.lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.erro {
  color: #b71c1c;
}
</style>
