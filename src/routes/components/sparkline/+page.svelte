<script lang="ts">
  import Sparkline from '$lib/Sparkline/Sparkline.svelte';

  const week = [3, 8, 5, 12, 9, 14, 11];
  const orders = [4, 0, 6, 2, 0, 9, 7];
  const gaps = [3, 8, NaN, 12, 9, Infinity, 11, 6];
  const endsAtZero = [4, 6, 3, 8, 5, 0];
  const many = Array.from({ length: 120 }, (_, index) => 5 + Math.round(4 * Math.sin(index / 6)));
</script>

<div class="page-header">
  <span class="category-badge">Feedback & Status</span>
  <h1>Sparkline</h1>
</div>

<h3>Line</h3>
<div class="demo-row">
  <div class="demo-box"><Sparkline values={week} ariaLabel="Visitors this week" /></div>
  <div class="demo-box green">
    <Sparkline values={week} ariaLabel="Revenue this week" />
  </div>
</div>

<h3>Bars</h3>
<div class="demo-row">
  <div class="demo-box"><Sparkline values={orders} kind="bars" ariaLabel="Orders by day" /></div>
  <div class="demo-box green">
    <Sparkline values={week} kind="bars" ariaLabel="Sign-ups by day" />
  </div>
</div>

<h3>Edge cases</h3>
<div class="demo-row">
  <div class="demo-box"><Sparkline values={gaps} ariaLabel="Line with missing values" /></div>
  <div class="demo-box">
    <Sparkline values={gaps} kind="bars" ariaLabel="Bars with missing values" />
  </div>
  <div class="demo-box">
    <Sparkline values={endsAtZero} kind="bars" ariaLabel="Latest value is zero" />
  </div>
  <div class="demo-box">
    <Sparkline values={many} kind="bars" ariaLabel="Many values" />
  </div>
</div>

<style>
  .demo-box {
    width: 220px;
    --sparkline-height: 48px;
    --sparkline-color: #2563eb;
  }

  .green {
    --sparkline-color: #16a34a;
  }
</style>
