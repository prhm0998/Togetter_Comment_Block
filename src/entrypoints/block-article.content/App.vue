<script setup lang="ts">
import useDisableSyncXPost from '@/composables/useDisableSyncXPost'

const { totalIndex } = useCommentWatch()
useDialogWatch()
useStickyReload(totalIndex)
useDisableSyncXPost()

</script>

<template>
  <div />
</template>
