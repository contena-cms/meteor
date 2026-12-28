<template>
  <component :is="as" @click="$emit('click', closeModal)">
    <template v-for="(_, name) in slots" :key="name" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </component>
</template>

<script setup lang="ts">
import { useSlots, type Component, type Slots } from "vue";
import { useModalContext } from "../composables/useModalContext";

const slots: Slots = useSlots();

defineEmits(["click"]);

defineProps<{ as: Component | string }>();

const { setIsOpen } = useModalContext("mt-modal-trigger");

const closeModal = () => setIsOpen(false);
</script>
