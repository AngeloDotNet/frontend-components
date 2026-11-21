import { applicationConfig } from '@storybook/angular-vite';
import type { Preview } from '@storybook/angular-vite';
import { provideUi } from '../src/lib/core/provide-ui';

const preview: Preview = {
  // Ogni story gira in un'app con la stessa configurazione dell'app consumatrice.
  decorators: [applicationConfig({ providers: [provideUi()] })],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
};

export default preview;
