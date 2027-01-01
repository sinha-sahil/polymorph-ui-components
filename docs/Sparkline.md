# Sparkline

A small chart that shows a trend from a list of numbers. The `values` prop holds the numbers, oldest first. By default it draws a line with a soft shaded area under it and a dot on the latest value. With `kind="bars"` it draws one bar per value instead, with the latest bar highlighted. Zero or negative values show as a thin empty bar, and `NaN` or `Infinity` values leave a gap in the line or an empty bar. The chart fills the size of its container and uses the current text color unless you set the CSS variables.

## Usage

```svelte
<script>
  import { Sparkline } from 'polymorph-ui-components';
</script>

<Sparkline values={[3, 8, 5, 12, 9, 14, 11]} ariaLabel="Visitors this week" />

<Sparkline values={[4, 0, 6, 2, 0, 9, 7]} kind="bars" ariaLabel="Orders by day" />
```

## Props

| Prop      | Type               | Required | Default   | Description                                                                                                                                                            |
| --------- | ------------------ | -------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| values    | `number[]`         | Yes      | `[]`      | The numbers to show, oldest first. The chart is scaled from 0 (or the smallest negative value) up to the largest value.                                                |
| kind      | `'line' \| 'bars'` | No       | `'line'`  | Chart style. `line` draws a line with a shaded area; `bars` draws one bar per value.                                                                                   |
| ariaLabel | `string`           | No       | `'Trend'` | Accessible name of the chart, read by screen readers.                                                                                                                  |
| testId    | `string`           | No       | `-`       | Value for the data-pw attribute, used for end-to-end testing selectors.                                                                                                |
| classes   | `string`           | No       | `-`       | CSS class string applied to the component's top-level element. Useful for theming — define classes with CSS variable overrides and pass them to create variant styles. |

## CSS Variables

Override these custom properties to theme the component.

| Variable                          | Default           | CSS Property        | Description                                                        |
| --------------------------------- | ----------------- | ------------------- | ------------------------------------------------------------------ |
| `--sparkline-width`               | `100%`            | width               | Width of the chart.                                                |
| `--sparkline-height`              | `36px`            | height              | Height of the chart.                                               |
| `--sparkline-color`               | `currentColor`    | color               | Main color of the chart, used by the line, area, dot and bars.     |
| `--sparkline-line-color`          | `currentColor`    | stroke              | Color of the line.                                                 |
| `--sparkline-line-width`          | `1.75`            | stroke-width        | Thickness of the line.                                             |
| `--sparkline-area-color`          | `currentColor`    | stop-color          | Color of the shaded area under the line.                           |
| `--sparkline-area-opacity`        | `0.2`             | stop-opacity        | Opacity of the shaded area at the top. It fades out to the bottom. |
| `--sparkline-dot-color`           | `currentColor`    | background          | Color of the dot on the latest value.                              |
| `--sparkline-dot-size`            | `7px`             | width, height       | Size of the dot on the latest value. Set to `0` to hide it.        |
| `--sparkline-dot-ring-width`      | `2px`             | box-shadow          | Width of the ring around the dot.                                  |
| `--sparkline-dot-ring-color`      | `transparent`     | box-shadow          | Color of the ring around the dot.                                  |
| `--sparkline-bar-gap`             | `4px`             | gap                 | Space between bars.                                                |
| `--sparkline-bar-radius`          | `3px 3px 1px 1px` | border-radius       | Corner rounding of each bar.                                       |
| `--sparkline-bar-min-width`       | `2px`             | min-width           | Minimum width of a bar. Older bars that don't fit are hidden.      |
| `--sparkline-bar-min-height`      | `3px`             | min-height, height  | Minimum height of a bar, also used for empty bars.                 |
| `--sparkline-bar-color`           | `currentColor`    | background          | Color of the bars other than the latest.                           |
| `--sparkline-bar-opacity`         | `0.26`            | opacity             | Opacity of the bars other than the latest.                         |
| `--sparkline-bar-latest-color`    | `currentColor`    | background          | Color of the latest bar.                                           |
| `--sparkline-bar-empty-color`     | `#e4e4e7`         | background          | Color of empty bars (zero, negative or missing values).            |
| `--sparkline-transition-duration` | `0.3s`            | transition-duration | Duration of the animation when bar heights change.                 |

## Accessibility

- The chart has `role="img"` and is read as a single image using `ariaLabel`.
- Use `ariaLabel` to describe the trend, e.g. `Visitors this week, rising`.

## Web Component

Tag: `<pui-sparkline>`

Set `values` from JavaScript, since it is an array.

```html
<pui-sparkline kind="bars" aria-label="Orders by day"></pui-sparkline>
<script>
  document.querySelector('pui-sparkline').values = [4, 0, 6, 2, 0, 9, 7];
</script>
```
