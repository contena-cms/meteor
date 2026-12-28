<template>
  <div :class="['mt-search', `mt-search--size-${size}`, { 'mt-search--disabled': disabled }]">
    <input
      :value="modelValue"
      class="mt-search__input"
      :disabled="disabled"
      type="search"
      :autocomplete="autocomplete"
      data-1p-ignore
      data-lpignore="true"
      data-bwignore
      :placeholder="placeholder || t('placeholder')"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @change="$emit('change', ($event.target as HTMLInputElement).value)"
    />

    <mt-icon
      name="regular-search-s"
      size="var(--scale-size-14)"
      color="var(--color-icon-primary-default)"
    />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import MtIcon from "../mt-icon/mt-icon.vue";

withDefaults(
  defineProps<{
    modelValue?: string;
    placeholder?: string;
    size?: "small" | "default";
    disabled?: boolean;
    autocomplete?: string;
  }>(),
  {
    size: "default",
    autocomplete: "off",
  },
);

const { t } = useI18n({
  messages: {
    en: {
      placeholder: "Search",
    },
    zh: {
      placeholder: "搜索",
    },
  },
});

defineEmits<{
  (e: "change", value: string): void;
  (e: "update:modelValue", value: string): void;
}>();
</script>

<style scoped>
.mt-search {
  background: var(--color-background-primary-default);
  border: 1px solid var(--color-border-primary-default);
  border-radius: var(--border-radius-xs);
  color: var(--color-text-primary-default);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xs);
  overflow: hidden;
  display: flex;
  align-items: center;

  &:focus-within {
    outline: var(--scale-size-2) solid var(--color-border-brand-default);
    outline-offset: var(--scale-size-2);
  }
}

.mt-search--size-default {
  min-height: var(--mt-control-height);
  padding: 0 var(--mt-control-padding);
}

.mt-search--size-small {
  min-height: var(--mt-control-height-small);
  padding: 0 var(--scale-size-8);
}

.mt-search__input {
  display: block;
  width: 100%;
  border: none;
  background: transparent;
  font-size: var(--font-size-xs);
  font-family: var(--font-family-body);
  line-height: var(--font-line-height-xs);
  color: var(--color-text-primary-default);
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  &::-webkit-search-cancel-button,
  &::-webkit-search-decoration,
  &::-webkit-search-results-button,
  &::-webkit-search-results-decoration {
    display: none;
  }

  &::placeholder {
    color: var(--color-text-secondary-default);
  }

  &:disabled {
    color: var(--color-text-primary-disabled);

    &::placeholder {
      color: var(--color-text-secondary-default);
    }
  }
}

.mt-search--disabled {
  background-color: var(--color-background-tertiary-default);
}
</style>
