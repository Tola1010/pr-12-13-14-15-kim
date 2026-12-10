<script setup>
defineProps({item:{type:Object,required:true}})
defineEmits(['remove','toggle'])
</script>
<template><article class="card"><span class="pill">{{item.status ?? (item.active ? 'Активна' : item.active === false ? 'Неактивна' : 'Статус не указан')}}</span><h3 style="margin-top:13px">{{item.title ?? 'Без названия'}}</h3><p class="muted">Приоритет: {{item.priority ?? 'не задан'}}</p><div class="row"><button @click="$emit('toggle',item.id)">{{item.active ? 'Снять отметку' : 'Отметить'}}</button><button @click="$emit('remove',item.id)">Удалить</button></div></article></template>
