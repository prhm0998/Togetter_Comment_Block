<script setup lang="ts">
import useUserOption, { type UserOption } from '@/composables/useUserOption'

import Checkbox from './CheckBox.vue'
import Header from './Header.vue'

const { state, updateUserOption } = useUserOption()

export interface UserOptionEntry {
  key: keyof UserOption
  label: string
}

interface UserOptionGroup {
  title: string
  options: UserOptionEntry[]
}

const enabledOption: UserOptionEntry = {
  key: 'enableHideComment',
  label: 'コメントの非表示設定を有効化する',
}

const enableHideArticleOption: UserOptionEntry = {
  key: 'enableHideArticle',
  label: '記事の非表示設定を有効化する',
}

const groups: UserOptionGroup[] = [
  {
    title: '非表示の方法',
    options: [
      { key: 'useCommentShowOnHover', label: '非表示コメントをホバーで表示する' },
      { key: 'useArticleShowOnHover', label: '非表示記事をホバーで表示する' },
    ],
  },
  {
    title: '禁止語句への反応',
    options: [
      {
        key: 'useTemporaryWordSensitive',
        label: '次の読み込みまで非表示ユーザーとして扱う',
      },
      {
        key: 'useWordSensitive',
        label: '非表示ユーザーに登録する',
      },
    ],
  },
  {
    title: 'メンションへの反応',
    options: [
      {
        key: 'useTemporaryMentionSensitive',
        label: '次の読み込みまで非表示ユーザーとして扱う',
      },
      {
        key: 'useMentionSensitive',
        label: '非表示ユーザーに登録する',
      },
    ],
  },
  {
    title: '文字列の判定',
    options: [
      { key: 'useNormalize', label: 'ひらがな・カタカナを区別しない' },
      { key: 'useCaseInsensitive', label: '大文字・小文字を区別しない' },
    ],
  },
  {
    title: 'その他',
    options: [
      {
        key: 'useDisableSyncXPost',
        label: 'デフォルトで書き込みをXにポストしない',
      },
    ],
  },
]

function toggleOption(key: keyof UserOption) {
  updateUserOption({ type: 'toggle', key })
}

function resetOptions() {
  updateUserOption({ type: 'reset' })
}
</script>

<template>
  <div class="box-border flex flex-col h-[535px] w-[520px]">
    <Header />

    <div v-if="state" class="flex flex-col flex-grow min-h-0">
      <!-- コメント非表示の有効化 -->
      <section class="pb-2">
        <Checkbox :id="enabledOption.key" :label="enabledOption.label" :model-value="state[enabledOption.key]"
          @update:model-value="toggleOption(enabledOption.key)" />
      </section>

      <!-- 記事非表示の有効化 -->
      <section class="border-b border-gray-200 pb-2">
        <Checkbox :id="enableHideArticleOption.key" :label="enableHideArticleOption.label"
          :model-value="state[enableHideArticleOption.key]"
          @update:model-value="toggleOption(enableHideArticleOption.key)" />
      </section>

      <!-- グループ設定 -->
      <div class="flex-grow min-h-0 overflow-y-auto py-2 space-y-3">
        <section v-for="group in groups" :key="group.title" class="flex flex-col gap-1">
          <h3 class="font-semibold text-gray-600 text-sm">
            {{ group.title }}
          </h3>

          <Checkbox v-for="option in group.options" :id="option.key" :key="option.key" :label="option.label"
            :model-value="state[option.key]" @update:model-value="toggleOption(option.key)" />
        </section>
      </div>

      <!-- リセット -->
      <div class="flex justify-end pt-2">
        <button type="button"
          class="border border-gray-300 hover:bg-gray-100 px-3 py-1.5 rounded text-sm transition-colors"
          @click="resetOptions">
          オプションをリセット
        </button>
      </div>
    </div>
  </div>
</template>
