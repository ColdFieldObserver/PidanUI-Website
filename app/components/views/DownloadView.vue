<script setup lang="ts">
import { PROMO_IMAGE } from '~/data/home';
import { DOWNLOAD_META } from '~/data/downloads';
import { isBlankLink } from '~/data/socialLinks';
</script>

<template>
  <div class="mx-auto max-w-page">
    <!-- UPageHeader 默认标题是 h1；这里把内建 title 降级为 div，真正的 h1 由 PageTitle 供给 -->
    <UPageHeader :as="{ title: 'div' }" class="list-head">
      <template #title>
        <PageTitle title="下载 PidanUI" />
      </template>
      <template #description>
        <p>选择适合你的版本，建议根据实际需求选择。</p>
      </template>
      <template #links>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-dimmed">
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-download" class="size-4" aria-hidden="true" />
            网盘直链 · 免费
          </span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-shield-check" class="size-4" aria-hidden="true" />
            非盈利 · 禁止商用
          </span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-package" class="size-4" aria-hidden="true" />
            共 {{ DOWNLOAD_META.length }} 个版本
          </span>
        </div>
      </template>
    </UPageHeader>

    <UAlert
      class="mb-12"
      variant="soft"
      color="primary"
      icon="i-lucide-triangle-exclamation-point"
      title="下载须知"
      description="由于 123 云盘最近调整了免费用户的使用政策，本页面提供的系统镜像的下载可能会受到限制。我们正在考虑提供第二下载源（镜像源）。"
    />

    <EmptyState v-if="DOWNLOAD_META.length === 0" text="暂无版本信息" />

    <!-- 逐个版本一张卡片：宣传图通栏 + 标题/版本 + 描述 + 体积·日期 + 下载按钮。
         列数与新闻卡片同一套规则（UPageGrid 的 auto-fill + --grid-min） -->
    <UPageGrid v-else class="mt-6">
      <article
        v-for="(v, i) in DOWNLOAD_META"
        :key="v.id || i"
        class="flex flex-col overflow-hidden rounded-xl border border-ink-300/60 transition-[border-color,box-shadow] duration-200 hover:border-brand-600/40 hover:shadow-card dark:border-default"
      >
        <div class="aspect-[16/9] w-full overflow-hidden bg-muted">
          <SafeImage
            class="h-full w-full object-cover"
            :src="v.coverUrl || PROMO_IMAGE"
            :alt="`${v.type || '版本'} 宣传图`"
            width="960"
            height="540"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="flex flex-1 flex-col gap-3 p-5">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-semibold text-default">{{ v.type || '版本' }}</h2>
            <UBadge v-if="v.version" variant="soft" color="primary" size="sm" :label="v.version" />
          </div>

          <p v-if="v.description" class="text-[13.5px] leading-[1.7] text-toned">
            {{ v.description }}
          </p>

          <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-dimmed">
              <span v-if="v.fileSize" class="flex items-center gap-1.5">
                <UIcon name="i-lucide-hard-drive" class="size-3.5" aria-hidden="true" />
                {{ v.fileSize }}
              </span>
              <span v-if="v.updateDate" class="flex items-center gap-1.5">
                <UIcon name="i-lucide-calendar-days" class="size-3.5" aria-hidden="true" />
                {{ v.updateDate }}
              </span>
            </div>

            <UButton
              :href="!isBlankLink(v.downloadUrl) ? v.downloadUrl : 'https://example.com/'"
              target="_blank"
              rel="noopener"
              variant="soft"
              color="primary"
              icon="i-lucide-download"
              :label="!isBlankLink(v.downloadUrl) ? '下载' : '暂无链接'"
              :disabled="isBlankLink(v.downloadUrl)"
            />

            <UButton
              v-if="!isBlankLink(v.mirrorDownloadUrl)"
              :href="v.mirrorDownloadUrl"
              target="_blank"
              rel="noopener"
              variant="soft"
              color="primary"
              icon="i-lucide-download"
              label="镜像源下载"
            />
          </div>
        </div>
      </article>
    </UPageGrid>
  </div>
</template>

<style scoped>
@media (max-width: 768px) {
  /* 窄屏标题与右侧信息上下堆叠：scoped 未分层，能压过 wrapper 上的 flex-row */
  .list-head :deep([data-slot='wrapper']) {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
