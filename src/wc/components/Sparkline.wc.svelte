<svelte:options
  customElement={{
    tag: 'pui-sparkline',
    shadow: 'open',
    props: {
      values: { type: 'Object' },
      kind: { type: 'String', reflect: true },
      ariaLabel: { type: 'String', attribute: 'aria-label' },
      testId: { type: 'String', attribute: 'test-id' },
      classes: { type: 'String' }
    }
  }}
/>

<script lang="ts">
  import Sparkline from '$lib/Sparkline/Sparkline.svelte';
  let props = $props();
</script>

<Sparkline {...props} />
