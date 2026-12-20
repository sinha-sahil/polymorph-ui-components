<script lang="ts">
  import Choicebox from '$lib/Choicebox/Choicebox.svelte';

  let radioSelection = $state(0);
  let checkA = $state(false);
  let checkB = $state(false);
  let checkC = $state(false);
  let chip = $state(0);

  function selectRadio(index: number): void {
    radioSelection = index;
  }
</script>

<div class="page-header">
  <span class="category-badge">Form Controls</span>
  <h1>Choicebox</h1>
</div>

<h3>Radio mode</h3>
<div class="demo-row">
  <Choicebox mode="radio" selected={radioSelection === 0} onclick={() => selectRadio(0)}>
    <span class="choice-title">Standard Shipping</span>
    <span class="choice-desc">3-5 business days</span>
  </Choicebox>
  <Choicebox mode="radio" selected={radioSelection === 1} onclick={() => selectRadio(1)}>
    <span class="choice-title">Express Shipping</span>
    <span class="choice-desc">1-2 business days</span>
  </Choicebox>
  <Choicebox mode="radio" disabled>
    <span class="choice-title">Overnight</span>
    <span class="choice-desc">Next business day</span>
  </Choicebox>
</div>

<h3>Checkbox mode</h3>
<div class="demo-row">
  <Choicebox mode="checkbox" bind:selected={checkA}>
    <span class="choice-title">Gift wrapping</span>
  </Choicebox>
  <Choicebox mode="checkbox" bind:selected={checkB}>
    <span class="choice-title">Include receipt</span>
  </Choicebox>
</div>

<h3>Indicator first</h3>
<div class="demo-row">
  <Choicebox mode="checkbox" showIndicator classes="indicator-first" bind:selected={checkC}>
    I agree to the terms and conditions
  </Choicebox>
</div>

<h3>Hover and selected colours</h3>
<p class="choice-desc">Hovering a selected card keeps its selected colours.</p>
<div class="demo-row themed-choices">
  {#each ['All', 'Healthy', 'Failing'] as label, index (label)}
    <Choicebox mode="radio" selected={chip === index} onclick={() => (chip = index)}>
      <span class="choice-title">{label}</span>
    </Choicebox>
  {/each}
</div>

<style>
  .themed-choices {
    --choicebox-padding: 8px 14px;
    --choicebox-border: 1px solid #e4e4e7;
    --choicebox-hover-border-color: #a1a1aa;
    --choicebox-hover-background: #f4f4f5;
    --choicebox-selected-border-color: #2563eb;
    --choicebox-selected-background: #eff6ff;
  }

  :global(.indicator-first) {
    --choicebox-flex-direction: row-reverse;
    --choicebox-border: none;
    --choicebox-padding: 0;
  }

  .choice-title {
    font-weight: 600;
    font-size: 16px;
  }

  .choice-desc {
    font-size: 14px;
    opacity: 0.6;
  }
</style>
