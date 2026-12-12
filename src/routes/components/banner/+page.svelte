<script lang="ts">
  import Banner from '$lib/Banner/Banner.svelte';
  import Button from '$lib/Button/Button.svelte';
  import lockSvg from '$lib/assets/lock.svg?raw';

  let dismissVisible = $state(true);
</script>

<div class="page-header">
  <span class="category-badge">Feedback & Status</span>
  <h1>Banner</h1>
</div>

<div class="demo-row" style="flex-direction: column; max-width: 600px; gap: 12px;">
  <Banner text="This is an informational banner with a link." linkText="Learn more" />

  <Banner
    text="Dismissible banner."
    dismissible
    bind:visible={dismissVisible}
    ondismiss={() => console.log('dismissed')}
  />
  {#if !dismissVisible}
    <Button text="Reset" onclick={() => (dismissVisible = true)} />
  {/if}

  <div class="view-only">
    <Banner>
      {#snippet icon()}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html lockSvg}
      {/snippet}
      <strong>View only.</strong> You can see these settings but not change them.
    </Banner>
  </div>
</div>

<style>
  .view-only {
    --banner-border-radius: 10px;
    --banner-background: #eef6ff;
    --banner-box-shadow: inset 0 0 0 1px rgba(2, 104, 168, 0.3);
    --banner-justify-content: flex-start;
    --banner-white-space: normal;
  }
</style>
