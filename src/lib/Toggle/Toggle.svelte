<script lang="ts">
  import type { ToggleProperties } from './properties';

  let {
    checked = false,
    text = '',
    hideLabel = false,
    testId,
    classes,
    onclick
  }: ToggleProperties = $props();

  function handleCheckboxClick(e: MouseEvent): void {
    if (e.target instanceof HTMLInputElement && typeof e.target.checked === 'boolean') {
      checked = e.target.checked;
    }
    onclick?.(checked);
  }
</script>

<label class="container {classes ?? ''}" data-pw={testId}>
  <span class="text" class:visually-hidden={hideLabel} hidden={text.length === 0}>{text}</span>
  <span class="switch">
    <input class="input-checkbox" type="checkbox" {checked} onclick={handleCheckboxClick} />
    <span class="slider round"></span>
  </span>
</label>

<style>
  .container {
    display: var(--toggle-container-display, flex);
    width: var(--toggle-container-width, fit-content);
    align-items: var(--toggle-container-align-items, center);
    justify-content: var(--toggle-container-justify-content, flex-start);
    gap: var(--toggle-container-gap, 8px);
  }

  .text {
    font-size: var(--toggle-text-font-size, 14px);
    font-weight: var(--toggle-text-font-weight, 400);
    color: var(--toggle-text-color, inherit);
    margin: var(--toggle-text-margin, 0px 8px 0px 0px);
    order: var(--toggle-text-order, 0);
  }

  .text.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    clip-path: inset(50%);
    white-space: nowrap;
    border-width: 0;
  }

  .switch {
    position: relative;
    display: inline-block;
    width: var(--toggle-switch-width, 46px);
    height: var(--toggle-switch-height, 25px);
  }

  .switch .input-checkbox {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: var(--toggle-slider-top, 0);
    left: var(--toggle-slider-left, 0);
    right: var(--toggle-slider-right, 0);
    bottom: var(--toggle-slider-bottom, 0);
    background-color: var(--toggle-slider-unchecked-color, #e4e4e7);
    border: var(--toggle-slider-border, none);
    box-sizing: border-box;
    -webkit-transition: var(--toggle-slider-transition, 0.4s);
    transition: var(--toggle-slider-transition, 0.4s);
  }

  .slider:before {
    position: absolute;
    content: '';
    height: var(--toggle-ball-height, 23px);
    width: var(--toggle-ball-width, 23px);
    left: var(--toggle-slider-before-left, 2px);
    bottom: var(--toggle-slider-before-bottom);
    top: var(
      --toggle-slider-before-top,
      calc((var(--toggle-switch-height, 25px) - var(--toggle-ball-height, 23px)) / 2)
    );
    background-color: var(--toggle-slider-before-background-color, #ffffff);
    box-shadow: var(--toggle-knob-shadow, 0 1px 2px rgba(0, 0, 0, 0.3));
    -webkit-transition: var(--toggle-slider-transition, 0.4s);
    transition: var(--toggle-slider-transition, 0.4s);
  }

  .input-checkbox:checked + .slider {
    background-color: var(--toggle-slider-checked-color, #18181b);
  }

  .input-checkbox:focus + .slider {
    box-shadow: var(--toggle-slider-focus-shadow, 0 0 1px currentColor);
  }

  .input-checkbox:checked + .slider:before {
    transform: translateX(
      var(
        --toggle-ball-travel,
        calc(
          var(--toggle-switch-width, 46px) - var(--toggle-ball-width, 23px) - 2 *
            var(--toggle-slider-before-left, 2px)
        )
      )
    );
  }

  .slider.round {
    border-radius: var(--toggle-slider-border-radius, 23px);
  }

  .slider.round:before {
    border-radius: var(--toggle-slider-border-radius-before, 50%);
  }
</style>
