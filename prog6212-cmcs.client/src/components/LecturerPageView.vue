<script setup lang="ts">
  import { ref, onMounted, computed } from 'vue';
  import ClaimFormModal from '@/components/ClaimFormModal.vue';
  import { useApi } from '@/composables/useApi';

  interface Claim {
    claimId: number;
    claimDate: string;
    hoursWorked: number;
    totalAmount: number;
    status: number;
    notes: string;
    documents: { fileName: string; filePath: string }[];
  }

  const api = useApi();
  const claims = ref<Claim[]>([]);

  // Estatísticas
  const totalAmount = computed(() => claims.value.reduce((sum, c) => sum + c.totalAmount, 0));
  const pendingClaims = computed(() => claims.value.filter(c => c.status === 0).length);
  const approvedClaims = computed(() => claims.value.filter(c => c.status === 1).length);

  const cards = ref([
    { title: 'Total Claims Amount', value: '$0.00' },
    { title: 'Pending Claims',  value: '0' },
    { title: 'Approved Claims', value: '0' },
  ]);



  // Atualiza os valores dos cards
  function updateCards() {
    cards.value[0].value = `$${totalAmount.value.toFixed(2)}`;
    cards.value[1].value = pendingClaims.value.toString();
    cards.value[2].value = approvedClaims.value.toString();
  }

  async function fetchClaims() {
    const data = await api('/claims/mine'); // endpoint que retorna claims do lecturer logado
    claims.value = data;
    updateCards();
  }

  async function downloadFile(docId: number, fileName: string) {
    try {
      // Usa o useApi que você já tem
      const response = await api(`/SupportingDocuments/download/${docId}`);

      // Se a API retornar um blob diretamente
      const blob = new Blob([response]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Error', error);
     
    }
  }


  onMounted(fetchClaims);

</script>

<template>
<UContainer>
  <div class="grid grid-cols-3 gap-4 mb-10">
    <UCard v-for="card in cards">
 
      <div class="flex flex-col gap-2">
        {{card.title}}
        <span class="text-2xl font-semibold">{{card.value}}</span>
      </div>


    </UCard>
   </div>


  <UTabs :items="[{ label: 'My Claims' }]">
    <template #content="{ item }">
      <UCard>
         <div class="w-full flex justify-between items-center">
           <div>
             <h1 class="font-bold text-2xl">Claims</h1>
             <p class="text-sm text-gray-500">View and create claims</p>
           </div>

           <ClaimFormModal />
         </div>

        <div v-if="claims.length > 0" class="flex flex-col w-full gap-2 mt-4">
          <UCard v-for="claim in claims">
            <div class="w-full flex justify-between" items-center>
              <div class="flex flex-col gap-1">
                <span>{{claim.title}}</span>
                <span>{{claim.notes}}</span>
                <span>Worked Time: {{claim.hoursWorked}}</span>
                <span> {{new Date(claim.claimDate).toLocaleDateString()}}</span>
                <UButton v-if="claim.documents.length > 0" size="xs" label="Download document"
                        @click="downloadFile(claim.documents[0].documentId, claim.documents[0].fileName)"
                         class="w-fit"/>
             
              </div>
              <div class="flex flex-col gap-2 items-end">
                <span>{{claim.totalAmount}}</span>
                <UBadge v-if="claim.status === 0" variant="soft" color="neutral">Pending</UBadge>
                <UBadge v-else-if="claim.status === 1" >Approved</UBadge>
                <UBadge v-else color="error">Rejected</UBadge>
                
              </div>
            </div>
          </UCard>
        </div>

        <span v-else>No Claims</span>
      </UCard>
    </template>
  </UTabs>
  </UContainer>
</template>
