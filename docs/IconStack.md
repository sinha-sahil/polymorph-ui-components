# IconStack

A horizontal stack of circular icons/avatars where each icon overlaps the previous one by `--icon-stack-overlap`. Each item can be either an `image` (renders an `<img>`) or `text` (renders a text span). Icons are z-indexed so the first icon appears on top. Commonly used for showing multiple user avatars or bank icons in a compact space.

## Usage

```svelte
<script>
  import { IconStack } from 'polymorph-ui-components';
</script>

<IconStack />
```

### Overlap

Set `--icon-stack-overlap` to change how much each icon covers the previous one. Keep it at or below half an icon's width.

```svelte
<IconStack icons={people} --icon-stack-overlap="8px" />
```

The stack is shifted left by one overlap, so the first icon starts `--icon-stack-overlap` before the stack's own box, as it did when the overlap was a negative margin.

> **Breaking:** up to 0.15.0 the overlap came from a `-14px` left margin in the `--icon-stack-icon-margin` default. That default is now `0px` and the overlap has its own variable. If you set `--icon-stack-icon-margin` to change the overlap, set `--icon-stack-overlap` to the positive amount instead (for example `0 0 0 -8px` becomes `--icon-stack-overlap: 8px`).

## Props

| Prop    | Type              | Required | Default | Description                                                                                                                                                            |
| ------- | ----------------- | -------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| icons   | `IconStackItem[]` | Yes      | `-`     | Array of IconStackItem objects. Each item has a `type` ('image' or 'text') and a `content` string (URL for images, display text for text items).                       |
| testId  | `string`          | No       | `-`     | Test selector value applied as `data-pw` on the outermost element.                                                                                                     |
| classes | `string`          | No       | `-`     | CSS class string applied to the component's top-level element. Useful for theming — define classes with CSS variable overrides and pass them to create variant styles. |

## CSS Variables

Override these custom properties to theme the component.

| Variable                           | Default               | CSS Property    | Description                                             |
| ---------------------------------- | --------------------- | --------------- | ------------------------------------------------------- |
| `--icon-stack-container-margin`         | `0px`                 | margin          | Margin of the icon stack container.                     |
| `--icon-stack-icon-width`               | `36px`                | width           | Width of each icon circle.                              |
| `--icon-stack-icon-height`              | `36px`                | height          | Height of each icon circle.                             |
| `--icon-stack-icon-bg`                  | `white`               | background      | Background color of each icon circle.                   |
| `--icon-stack-icon-radius`              | `50%`                 | border-radius   | Corner rounding of each icon (50% for circle).          |
| `--icon-stack-overlap`                  | `14px`                | grid-auto-columns, left | How much each icon overlaps the previous one. At most half an icon's width. |
| `--icon-stack-icon-margin`              | `0px`                 | margin          | Margin of each icon. No longer sets the overlap; use `--icon-stack-overlap`. |
| `--icon-stack-icon-align-items`         | `center`              | align-items     | Vertical alignment of content inside each icon.         |
| `--icon-stack-icon-border`              | `1px solid currentColor` | border          | Border of each icon circle.                             |
| `--icon-stack-icon-justify-content`     | `center`              | justify-content | Horizontal alignment of content inside each icon.       |
| `--icon-stack-icon-shadow`              | `0 2px 4px #00000026` | box-shadow      | Box shadow of each icon circle.                         |
| `--icon-stack-img-width`                | `36px`                | width           | Width of the image inside each icon.                    |
| `--icon-stack-img-height`               | `36px`                | height          | Height of the image inside each icon.                   |
| `--icon-stack-text-container-width`           | `36px`                | width           | Width of text-type icon containers.                     |
| `--icon-stack-text-container-height`          | `36px`                | height          | Height of text-type icon containers.                    |
| `--icon-stack-text-container-align-items`     | `center`              | align-items     | Vertical alignment inside text-type icons.              |
| `--icon-stack-text-container-justify-content` | `center`              | justify-content | Horizontal alignment inside text-type icons.            |
| `--icon-stack-text-color`                     | `inherit`                | color           | Text color inside text-type icons.                      |
| `--icon-stack-text-size`                      | `inherit`             | font-size       | Font size inside text-type icons.                       |
| `--icon-stack-text-weight`                    | `inherit`             | font-weight     | Font weight inside text-type icons.                     |
| `--icon-stack-text-align`                     | `center`              | text-align      | Text alignment inside text-type icons.                  |

## Type Reference

Custom types used by this component's props and events:

### IconStackItem

```typescript
type IconStackItem = { type: 'image' | 'text'; content: string };
```

## Web Component

Tag: `<pui-icon-stack>`

```html
<pui-icon-stack></pui-icon-stack>
```

> **Note:** The `icons` prop is an array — set it via JavaScript property.
