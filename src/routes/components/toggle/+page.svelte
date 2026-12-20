<script lang="ts">
  import Toggle from '$lib/Toggle/Toggle.svelte';

  let toggleChecked = $state(false);
  let compactChecked = $state(true);
  let hiddenLabelChecked = $state(false);
</script>

<div class="page-header">
  <span class="category-badge">Form Controls</span>
  <h1>Toggle</h1>
</div>

<div
  class="demo-row"
  style="--toggle-text-order: 1; --toggle-switch-width: 40px; --toggle-switch-height: 20px; --toggle-ball-height: 18px; --toggle-ball-width: 18px;"
>
  <Toggle text="Dark mode" checked={toggleChecked} onclick={(val) => (toggleChecked = val)} />
  <span class="state-display">{toggleChecked ? 'ON' : 'OFF'}</span>
</div>

<h3>Compact, label hidden</h3>
<div
  class="demo-row"
  style="--toggle-switch-width: 32px; --toggle-switch-height: 18px; --toggle-ball-height: 14px; --toggle-ball-width: 14px;"
>
  <Toggle
    text="Compact switch"
    hideLabel
    checked={compactChecked}
    onclick={(val) => (compactChecked = val)}
  />
  <span class="state-display">{compactChecked ? 'ON' : 'OFF'}</span>
</div>

<h3>Large</h3>
<div
  class="demo-row"
  style="--toggle-switch-width: 64px; --toggle-switch-height: 32px; --toggle-ball-height: 28px; --toggle-ball-width: 28px; --toggle-slider-before-top: 2px;"
>
  <Toggle
    text="Large switch"
    hideLabel
    checked={hiddenLabelChecked}
    onclick={(val) => (hiddenLabelChecked = val)}
  />
  <span class="state-display">{hiddenLabelChecked ? 'ON' : 'OFF'}</span>
</div>
