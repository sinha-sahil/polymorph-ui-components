<script lang="ts">
  import Input from '$lib/Input/Input.svelte';
  import Icon from '$lib/Icon/Icon.svelte';
  import searchSvg from '$lib/assets/search.svg?raw';

  let inputValue = $state('');
  let searchValue = $state('');
</script>

<div class="page-header">
  <span class="category-badge">Form Controls</span>
  <h1>Input</h1>
</div>

<div class="demo-row" style="max-width: 400px;">
  <Input bind:value={inputValue} placeholder="Enter your name" label="Name" />
</div>

<div class="demo-row search-demo" style="max-width: 400px;">
  <Input bind:value={searchValue} dataType="text" placeholder="Search" ariaLabel="Search">
    {#snippet icon()}
      <Icon svg={searchSvg} />
    {/snippet}
  </Input>
</div>

<style>
  .search-demo {
    --input-container-width: 100%;
    --input-width: 100%;
    --icon-width: 16px;
    --icon-height: 16px;
    --icon-padding: 0;
    --icon-container-padding: 0;
  }
</style>
