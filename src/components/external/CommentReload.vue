<script setup lang="ts">
import { IconArrowSpin } from '@iconify-prerendered/vue-pepicons-pop'
</script>

<template>
  <div class="footer-comment-reload">
    <button class="css-1bottj1 reload-button tooltip-btn" data-tooltip="新規コメントを取得">
      <IconArrowSpin class="reload-icon" />
    </button>
  </div>
</template>

<style>
.reload-button {
  color: #6d6969;

}

.reload-icon {
  width: 60%;
  height: 60%;
  display: block;
}

.tooltip-btn {
  position: relative;
}

/* 吹き出し本体 */
.tooltip-btn::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  padding: 6px 10px;
  border-radius: 6px;
  background: #86a3cc;
  color: #eee6e6;
  font-size: 12px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease, transform 0.15s ease;
  z-index: 10;
}

/* 三角形の矢印 */
.tooltip-btn::before {
  content: "";
  position: absolute;
  bottom: calc(100% + 2px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  border: 6px solid transparent;
  border-top-color: #48576b;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease, transform 0.15s ease;
  z-index: 10;
}

.tooltip-btn:hover::after,
.tooltip-btn:hover::before,
.tooltip-btn:focus-visible::after,
.tooltip-btn:focus-visible::before {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>