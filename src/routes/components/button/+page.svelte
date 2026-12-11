<script lang="ts">
  import Button from '$lib/Button/Button.svelte';
</script>

<div class="page-header">
  <span class="category-badge">Buttons & Actions</span>
  <h1>Button</h1>
</div>

<div class="demo-row">
  <Button text="Primary" onclick={() => alert('Clicked!')} />
  <Button text="Disabled" enable={false} />
  <Button text="With Loader" showLoader loaderType="Circular" />
</div>

<h3 id="as-a-link">As a link</h3>
<div class="demo-row">
  <Button text="Primary" href="#as-a-link" />
  <div class="secondary-link">
    <Button text="Secondary" href="#as-a-link" />
  </div>
  <Button text="Disabled" href="#as-a-link" disabled />
</div>

<style>
  .secondary-link {
    --button-color: transparent;
    --button-text-color: #18181b;
    --button-border: 1px solid #18181b;
    --button-hover-color: #eef1f9;
  }
</style>
