<script lang="ts">
  import Avatar from '$lib/Avatar/Avatar.svelte';
</script>

<div class="page-header">
  <span class="category-badge">Media</span>
  <h1>Avatar</h1>
</div>

<div class="demo-row" style="align-items: center;">
  <Avatar src="https://i.pravatar.cc/150?img=5" alt="Jane Doe" name="Jane Doe" size="small" />
  <Avatar src="https://i.pravatar.cc/150?img=12" alt="John Smith" name="John Smith" size="medium" />
  <Avatar alt="Alice Wonderland" name="Alice Wonderland" size="large" />
  <Avatar alt="Bob" name="Bob" size="medium" />
</div>

<h3>Custom initials and decorative</h3>
<div class="demo-row">
  <Avatar alt="Ana" name="Ana" initials="AN" />
  <Avatar alt="Unknown user" name="" initials="?" />
  <span class="named-avatar">
    <Avatar alt="" name="Maria Ionescu" size="small" />
    <span>Maria Ionescu</span>
  </span>
</div>

<style>
  .named-avatar {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
</style>
