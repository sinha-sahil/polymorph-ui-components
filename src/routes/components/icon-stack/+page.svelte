<script lang="ts">
  import IconStack from '$lib/IconStack/IconStack.svelte';
</script>

<div class="page-header">
  <span class="category-badge">Data Display</span>
  <h1>IconStack</h1>
</div>

<div class="demo-row">
  <IconStack
    icons={[
      { type: 'image', content: 'https://picsum.photos/32/32?random=30' },
      { type: 'image', content: 'https://picsum.photos/32/32?random=31' },
      { type: 'text', content: '+3' }
    ]}
  />
</div>

<h3>Smaller overlap</h3>
<div class="demo-row" style="--icon-stack-overlap: 8px;">
  <IconStack
    icons={[
      { type: 'image', content: 'https://picsum.photos/32/32?random=32' },
      { type: 'image', content: 'https://picsum.photos/32/32?random=33' },
      { type: 'image', content: 'https://picsum.photos/32/32?random=34' },
      { type: 'text', content: '+5' }
    ]}
  />
</div>
