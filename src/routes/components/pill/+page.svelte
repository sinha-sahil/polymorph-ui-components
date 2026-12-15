<script lang="ts">
  import Pill from '$lib/Pill/Pill.svelte';
  import Button from '$lib/Button/Button.svelte';

  let pillItems = $state(['Svelte', 'React', 'Vue', 'Angular']);
</script>

<div class="page-header">
  <span class="category-badge">Buttons & Actions</span>
  <h1>Pill</h1>
</div>

<div class="demo-row">
  {#each pillItems as item (item)}
    <Pill
      text={item}
      dismissible
      ondismiss={() => (pillItems = pillItems.filter((p) => p !== item))}
    />
  {/each}
  {#if pillItems.length === 0}
    <Button
      text="Reset Pills"
      onclick={() => (pillItems = ['Svelte', 'React', 'Vue', 'Angular'])}
    />
  {/if}
</div>

<div class="demo-row">
  <span class="status-live">
    <Pill text="Live">
      {#snippet icon()}
        <span class="dot"></span>
      {/snippet}
    </Pill>
  </span>
  <span class="status-paused">
    <Pill text="Paused">
      {#snippet icon()}
        <span class="dot"></span>
      {/snippet}
    </Pill>
  </span>
</div>

<style>
  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  .status-live {
    --pill-icon-color: #16a34a;
  }

  .status-paused {
    --pill-icon-color: #71717a;
  }
</style>
