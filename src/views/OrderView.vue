<script setup lang="ts">
import { ref } from 'vue'
import Select from 'primevue/select';
import Button from 'primevue/button';

const fabric = ref('Ткань 1');
const fabrics = ref(['Ткань 1', 'Ткань 2', 'Ткань 3']);
const size = ref('Односпальное');
const sizes = ref(['Односпальное', 'Полуторное', 'Двуспальное']);

const submitOrder = () => {
    const message = `Здравствуйте! Хочу заказать постельное белье. 
Ткань: ${fabric.value}
Размер: ${size.value}`;

    // 2. Кодируем текст для URL (чтобы пробелы и спецсимволы не сломали ссылку)
    const encodedText = encodeURIComponent(message);
    
    // 3. Ваш username в Telegram (без символа @)
    const telegramUsername = 'tytshjutkletsk'; 

    // 4. Открываем ссылку в новой вкладке
    const url = `https://t.me/${telegramUsername}?text=${encodedText}`;
    window.open(url, '_blank');
}
</script>

<template>
    <div class="flex flex-column align-items-center gap-4">
        <h2>Оформление заказа</h2>
        <div class="flex flex-row align-items-center gap-2">
            <label style="white-space: nowrap;" for="fabric">Выберите ткань</label>
            <Select id="fabric" v-model="fabric" :options="fabrics" class="w-full" />
        </div>
        <div class="flex flex-row align-items-center gap-2">
            <label style="white-space: nowrap;" for="size">Тип комплекта</label>
            <Select id="size" v-model="size" :options="sizes" class="w-full" />
        </div>
        <Button label="Отправить заказ в телеграм!" icon="pi pi-check" raised class="mt-2" @click="submitOrder" />
    </div>
</template>