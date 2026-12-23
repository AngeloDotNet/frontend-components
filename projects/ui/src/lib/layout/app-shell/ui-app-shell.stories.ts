import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiAppShell } from './ui-app-shell';

const meta: Meta<UiAppShell> = {
  title: 'Layout/UiAppShell',
  component: UiAppShell,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiAppShell] })],
  args: { showSidebar: true }
};

export default meta;
type Story = StoryObj<UiAppShell>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-app-shell [showSidebar]="showSidebar">
        <div uiShellHeader style="padding:1rem;border-bottom:1px solid #e5e7eb">Testata applicazione</div>
        <nav uiShellSidebar><p>Dashboard</p><p>Clienti</p><p>Ordini</p></nav>
        <p>Contenuto della pagina.</p>
      </ui-app-shell>
    `
  })
};

/** Larghezza della barra laterale impostata dall'app con la variabile CSS. */
export const WideSidebar: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-app-shell [showSidebar]="showSidebar" style="--ui-app-shell-sidebar-width: 22rem">
        <div uiShellHeader style="padding:1rem;border-bottom:1px solid #e5e7eb">Testata applicazione</div>
        <nav uiShellSidebar><p>Dashboard</p><p>Clienti</p><p>Ordini</p></nav>
        <p>Contenuto della pagina.</p>
      </ui-app-shell>
    `
  })
};
