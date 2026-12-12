<script lang="ts">
  import Stepper from '$lib/Stepper/Stepper.svelte';

  let currentStep = $state(1);
</script>

<div class="page-header">
  <span class="category-badge">Navigation</span>
  <h1>Stepper</h1>
</div>

<div class="demo-row" style="max-width: 600px;">
  <Stepper
    steps={[{ label: 'Cart' }, { label: 'Shipping' }, { label: 'Payment' }, { label: 'Confirm' }]}
    currentStepIndex={currentStep}
    onhandlestepclick={(e) => (currentStep = e.selectedIndex)}
  />
</div>

<h3>Progress only</h3>
<div class="demo-row waiting-demo" style="max-width: 600px;">
  <Stepper
    steps={[{ label: 'Cart' }, { label: 'Shipping' }, { label: 'Payment' }, { label: 'Confirm' }]}
    currentStepIndex={1}
    ariaLabel="Step 2 of 4: Shipping"
    waiting
  />
</div>

<style>
  .waiting-demo {
    --step-index-container-waiting-background: repeating-linear-gradient(
      45deg,
      currentColor 0 4px,
      color-mix(in srgb, currentColor 55%, transparent) 4px 8px
    );
  }
</style>
