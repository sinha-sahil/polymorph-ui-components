# Toggle

A labeled on/off switch with sliding ball animation. The `checked` prop controls the toggle state and the `onclick` event returns the new boolean state after toggling. The text label can be positioned relative to the switch using CSS order, and is the switch's accessible name.

## Usage

```svelte
<script>
  import { Toggle } from 'polymorph-ui-components';
</script>

<Toggle />
```

### Hidden Label

Use `hideLabel` when the surrounding UI already says what the switch does. The text stays in the page for screen readers and is still the switch's accessible name.

```svelte
<Toggle text="Enable source" hideLabel checked={enabled} onclick={(on) => (enabled = on)} />
```

### Custom Sizes

The ball travels `--toggle-switch-width − --toggle-ball-width − 2 × --toggle-slider-before-left` and sits `(--toggle-switch-height − --toggle-ball-height) / 2` from the top, so resizing the track or ball keeps the ball inside the track and centred. Set `--toggle-ball-travel` only when the track also has a border or custom insets.

```svelte
<Toggle
  text="Compact"
  --toggle-switch-width="32px"
  --toggle-switch-height="18px"
  --toggle-ball-width="14px"
  --toggle-ball-height="14px"
/>
```

## Props

| Prop    | Type      | Required | Default | Description                                                                                                                                                            |
| ------- | --------- | -------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| checked | `boolean` | No       | `false` | The current on/off state of the toggle switch.                                                                                                                         |
| text    | `string`  | Yes      | `''`    | Label text displayed next to the toggle switch.                                                                                                                        |
| hideLabel | `boolean` | No     | `false` | Hides the label visually but keeps it for screen readers, so it is still the switch's accessible name.                                                                |
| testId  | `string`  | No       | `-`     | Test selector value applied as `data-pw` on the outermost element.                                                                                                     |
| classes | `string`  | No       | `-`     | CSS class string applied to the component's top-level element. Useful for theming — define classes with CSS variable overrides and pass them to create variant styles. |

## Events

| Event   | Type                         | Description                                                                                            |
| ------- | ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| onclick | `(checked: boolean) => void` | Fires after the toggle state changes. Receives the new boolean checked value (true = on, false = off). |

## CSS Variables

Override these custom properties to theme the component.

| Variable                                  | Default           | CSS Property       | Description                                                  |
| ----------------------------------------- | ----------------- | ------------------ | ------------------------------------------------------------ |
| `--toggle-container-display`              | `flex`            | display            | Display mode of the toggle container.                        |
| `--toggle-container-align-items`          | `center`          | align-items        | Vertical alignment of switch and label.                      |
| `--toggle-container-justify-content`      | `flex-start`      | justify-content    | Horizontal placement of label and switch; `space-between` puts them at opposite ends. |
| `--toggle-container-width`               | `fit-content`     | width              | Width of the toggle; the whole width is clickable. `100%` with `space-between` makes a full-width row. |
| `--toggle-container-gap`                  | `8px`             | gap                | Gap between the switch and label text.                       |
| `--toggle-text-font-size`                 | `14px`            | font-size          | Font size of the label text.                                 |
| `--toggle-text-font-weight`               | `400`             | font-weight        | Font weight of the label text.                               |
| `--toggle-text-color`                     | `inherit`         | color              | Color of the label text.                                     |
| `--toggle-text-margin`                    | `0px 8px 0px 0px` | margin             | Margin around the label text.                                |
| `--toggle-text-order`                     | `0`               | order              | Flex order of the label (0 = before switch, higher = after). |
| `--toggle-switch-width`                   | `46px`            | width              | Width of the toggle switch track.                            |
| `--toggle-switch-height`                  | `25px`            | height             | Height of the toggle switch track.                           |
| `--toggle-slider-top`                     | `0`               | top                | Top position of the slider track.                            |
| `--toggle-slider-left`                    | `0`               | left               | Left position of the slider track.                           |
| `--toggle-slider-right`                   | `0`               | right              | Right position of the slider track.                          |
| `--toggle-slider-bottom`                  | `0`               | bottom             | Bottom position of the slider track.                         |
| `--toggle-slider-unchecked-color`                | `#e4e4e7`         | background-color   | Background color of the track when unchecked (off).          |
| `--toggle-slider-border`                  | `none`            | border             | Border of the slider track.                                  |
| `--toggle-slider-transition`              | `0.4s`            | -webkit-transition | Transition duration for the sliding animation.               |
| `--toggle-ball-height`                    | `23px`            | height             | Height of the sliding ball/thumb.                            |
| `--toggle-ball-width`                     | `23px`            | width              | Width of the sliding ball/thumb.                             |
| `--toggle-slider-before-left`             | `2px`             | left               | Left position of the ball when unchecked.                    |
| `--toggle-ball-travel`                    | `calc(var(--toggle-switch-width) - var(--toggle-ball-width) - 2 * var(--toggle-slider-before-left))` (`19px` at default sizes) | transform | How far the ball moves when checked. Derived from the track and ball sizes; override when the track has a border or custom insets. |
| `--toggle-slider-before-bottom`           | `-`               | bottom             | Bottom position of the ball. No default, kept for compatibility. `top` and `--toggle-ball-height` place the ball, so this has no effect. |
| `--toggle-slider-before-top`              | `calc((var(--toggle-switch-height) - var(--toggle-ball-height)) / 2)` (`1px` at default sizes) | top | Top position of the ball. Derived so the ball is centred vertically at any track and ball height. |
| `--toggle-slider-before-background-color` | `#ffffff`         | background-color   | Background color of the ball/thumb.                          |
| `--toggle-slider-checked-color`                  | `#18181b`         | background-color   | Background color of the track when checked (on).             |
| `--toggle-slider-focus-shadow`                   | `0 0 1px currentColor` | box-shadow    | Focus ring shadow shown when the switch is focused.          |
| `--toggle-slider-border-radius`                  | `23px`            | border-radius      | Corner rounding of the slider track.                         |
| `--toggle-slider-border-radius-before`           | `50%`             | border-radius      | Corner rounding of the ball/thumb.                           |

## Accessibility

- The root is a `<label>` wrapping the text and the switch, so `text` is announced as the switch's name and clicking the text flips the switch.
- With `hideLabel`, the text is visually hidden but stays in the accessibility tree, so the switch keeps its name.

## Web Component

Tag: `<pui-toggle>`

```html
<pui-toggle text="Dark mode" checked></pui-toggle>
<pui-toggle text="Enable source" hide-label></pui-toggle>
```
