/// <reference types="vite/client" />

declare namespace JSX {
  interface IntrinsicElements {
    'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      src?: string;
      alt?: string;
      'camera-controls'?: string;
      'touch-action'?: string;
      'auto-rotate'?: string;
      'rotation-per-second'?: string;
      'interaction-prompt'?: string;
      'shadow-intensity'?: string;
      exposure?: string;
      'environment-image'?: string;
      'camera-orbit'?: string;
      'field-of-view'?: string;
      loading?: string;
      reveal?: string;
      ar?: string;
      'ar-modes'?: string;
    };
  }
}
