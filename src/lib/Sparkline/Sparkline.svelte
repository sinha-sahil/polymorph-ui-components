<script lang="ts">
  import type { SparklineProperties } from './properties';

  let { values = [], kind = 'line', ariaLabel, testId, classes }: SparklineProperties = $props();

  const VIEW_WIDTH = 100;
  const VIEW_HEIGHT = 32;
  const TOP_GAP = 4;
  const BOTTOM_GAP = 2;

  const uid = $props.id();

  type Point = { x: number; y: number };

  // A value that is not a finite number (NaN, Infinity) counts as missing: it leaves a gap in
  // the line and an empty bar, and is left out when finding the chart's highest and lowest value.
  function toSegments(list: number[]): Point[][] {
    const finite = list.filter((value) => Number.isFinite(value));
    if (finite.length === 0) {
      return [];
    }
    const max = Math.max(...finite);
    const min = Math.min(0, ...finite);
    const span = max - min === 0 ? 1 : max - min;
    const usable = VIEW_HEIGHT - TOP_GAP - BOTTOM_GAP;
    const step = list.length === 1 ? 0 : VIEW_WIDTH / (list.length - 1);
    const segments: Point[][] = [];
    let current: Point[] = [];
    list.forEach((value, index) => {
      if (!Number.isFinite(value)) {
        if (current.length > 0) {
          segments.push(current);
          current = [];
        }
        return;
      }
      current.push({
        x: list.length === 1 ? VIEW_WIDTH / 2 : index * step,
        y: VIEW_HEIGHT - BOTTOM_GAP - ((value - min) / span) * usable
      });
    });
    if (current.length > 0) {
      segments.push(current);
    }
    return segments;
  }

  function toLinePath(points: Point[]): string {
    return points
      .map(
        (point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`
      )
      .join(' ');
  }

  function toAreaPath(points: Point[]): string {
    const first = points.at(0);
    const last = points.at(-1);
    if (typeof first === 'undefined' || typeof last === 'undefined') {
      return '';
    }
    return `${toLinePath(points)} L${last.x.toFixed(2)} ${VIEW_HEIGHT} L${first.x.toFixed(2)} ${VIEW_HEIGHT} Z`;
  }

  function isEmptyBar(value: number): boolean {
    return !Number.isFinite(value) || value <= 0;
  }

  function barHeight(value: number, peak: number): string {
    if (peak <= 0) {
      return '0%';
    }
    return `${Math.max(0, Math.min(100, (value / peak) * 100)).toFixed(2)}%`;
  }

  let segments = $derived(toSegments(values));
  let linePath = $derived(segments.map(toLinePath).join(' '));
  let areaPath = $derived(segments.map(toAreaPath).join(' '));
  let lastPoint = $derived(segments.at(-1)?.at(-1));
  let peak = $derived(Math.max(0, ...values.filter((value) => Number.isFinite(value))));
</script>

{#if kind === 'bars'}
  <div
    class="sparkline bars {classes ?? ''}"
    role="img"
    aria-label={ariaLabel ?? 'Trend'}
    data-pw={testId}
  >
    {#each values as value, index (index)}
      <span
        class="bar"
        class:latest={index === values.length - 1}
        class:empty={isEmptyBar(value)}
        style:height={isEmptyBar(value) ? null : barHeight(value, peak)}
      ></span>
    {/each}
  </div>
{:else}
  <div
    class="sparkline {classes ?? ''}"
    role="img"
    aria-label={ariaLabel ?? 'Trend'}
    data-pw={testId}
  >
    <svg viewBox="0 0 {VIEW_WIDTH} {VIEW_HEIGHT}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sparkline-area-{uid}" x1="0" x2="0" y1="0" y2="1">
          <stop class="area-top" offset="0%" />
          <stop class="area-bottom" offset="100%" />
        </linearGradient>
      </defs>
      <path class="area" d={areaPath} fill="url(#sparkline-area-{uid})" />
      <path
        class="line"
        d={linePath}
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    {#if typeof lastPoint !== 'undefined'}
      <span
        class="dot"
        style:left="{(lastPoint.x / VIEW_WIDTH) * 100}%"
        style:top="{(lastPoint.y / VIEW_HEIGHT) * 100}%"
        aria-hidden="true"
      ></span>
    {/if}
  </div>
{/if}

<style>
  .sparkline {
    position: relative;
    display: block;
    width: var(--sparkline-width, 100%);
    height: var(--sparkline-height, 36px);
    color: var(--sparkline-color, currentColor);
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .area-top,
  .area-bottom {
    stop-color: var(--sparkline-area-color, currentColor);
  }

  .area-top {
    stop-opacity: var(--sparkline-area-opacity, 0.2);
  }

  .area-bottom {
    stop-opacity: 0;
  }

  .line {
    stroke: var(--sparkline-line-color, currentColor);
    stroke-width: var(--sparkline-line-width, 1.75);
  }

  .dot {
    position: absolute;
    width: var(--sparkline-dot-size, 7px);
    height: var(--sparkline-dot-size, 7px);
    border-radius: 50%;
    background: var(--sparkline-dot-color, currentColor);
    box-shadow: 0 0 0 var(--sparkline-dot-ring-width, 2px)
      var(--sparkline-dot-ring-color, transparent);
    transform: translate(-50%, -50%);
  }

  /* With more bars than fit, the oldest are cut off on the left so the latest stay in view. */
  .bars {
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    gap: var(--sparkline-bar-gap, 4px);
    overflow: hidden;
  }

  .bar {
    flex: 1 0 0;
    min-width: var(--sparkline-bar-min-width, 2px);
    min-height: var(--sparkline-bar-min-height, 3px);
    border-radius: var(--sparkline-bar-radius, 3px 3px 1px 1px);
    background: var(--sparkline-bar-color, currentColor);
    opacity: var(--sparkline-bar-opacity, 0.26);
    transition: height var(--sparkline-transition-duration, 0.3s) ease;
  }

  .bar.latest {
    background: var(--sparkline-bar-latest-color, currentColor);
    opacity: 1;
  }

  .bar.empty {
    height: var(--sparkline-bar-min-height, 3px);
    background: var(--sparkline-bar-empty-color, #e4e4e7);
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .bar {
      transition: none;
    }
  }
</style>
