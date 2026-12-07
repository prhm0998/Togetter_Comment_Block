<script setup lang="ts">
</script>

<template>
  <div id="WXT-ARTICLE-FIELD">
    <div></div>
  </div>
</template>

<style lang="scss">
.wxt-counter-wrapper {
  margin-right: auto;

  .counter-green {
    color: #568F78 !important;
  }

  .counter-yellow {
    color: #B18B43 !important;
  }

  .counter-red {
    color: #B56870 !important;
  }
}
</style>

<style lang="scss" scoped>
.counter-state {

  display: inline-block;
  padding: 2px 0;
  margin-top: 8px;

  font-size: 10px;
  font-weight: bold;
  color: #333;

  background: #f2f2f2;
  border-radius: 4px;
  line-height: 1;
}

.id-button {
  position: relative;
  display: inline-block;
  margin: 4px;
  padding: 5px 10px;
  font-size: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  color: #fff;
  transition:
    background-color 0.15s ease,
    opacity 0.15s ease;

  &:not(:hover) {
    opacity: 0.65;
  }

  &:hover {
    opacity: 1;
  }

  &.is-not-ignored {
    background-color: #C66B72;

    &:hover {
      background-color: #A94F58;
    }
  }

  &.is-ignored {
    background-color: #A94F58;

    &:hover {
      background-color: #39766E;
    }
  }

  .tooltip {
    opacity: 0;
    visibility: hidden;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 30px;
    display: inline-block;
    padding: 5px;
    white-space: nowrap;
    font-size: 0.8rem;
    line-height: 1.3;
    background: #333;
    color: #fff;
    border-radius: 3px;
    transition: 0.3s ease-in;
  }
}

/* ホバー時にツールチップの非表示を解除 */
.id-button:hover .tooltip {
  opacity: 1;
  visibility: visible;
}

.comment-action {
  display: flex;
  align-items: center;
  margin-left: 6px;
  gap: 3px;
}

.violation-rules {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}

.violation-tag {
  padding: 3px 5px;
  border-radius: 4px;
  background: #e8e8e8;
  color: #555;
  font-size: 10px;
  font-weight: bold;
  line-height: 1;
}
</style>