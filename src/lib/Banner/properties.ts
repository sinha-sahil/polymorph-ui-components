import type { Snippet } from 'svelte';

export type BannerProperties = OptionalBannerProperties & BannerEventProperties;

export type OptionalBannerProperties = {
  text?: string;
  children?: Snippet;
  icon?: Snippet;
  linkText?: string;
  dismissible?: boolean;
  visible?: boolean;
  testId?: string;
  rightContent?: Snippet;
  dismissIcon?: Snippet;
  classes?: string;
};

export type BannerEventProperties = {
  onclick?: (event: MouseEvent) => void;
  ondismiss?: () => void;
};
