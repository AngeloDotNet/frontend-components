import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiStepContentDirective, UiStepper } from './ui-stepper';

const meta: Meta<UiStepper> = {
  title: 'Navigazione/UiStepper',
  component: UiStepper,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiStepper, UiStepContentDirective] })],
  args: {
    steps: [
      { value: 1, label: 'Dati' },
      { value: 2, label: 'Indirizzo' },
      { value: 3, label: 'Conferma' }
    ],
    value: 1
  }
};

export default meta;
type Story = StoryObj<UiStepper>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-stepper [steps]="steps" [(value)]="value">
        <ng-template uiStepContent="1"><p>Inserisci i dati anagrafici.</p></ng-template>
        <ng-template uiStepContent="2"><p>Inserisci l'indirizzo.</p></ng-template>
        <ng-template uiStepContent="3"><p>Controlla e conferma.</p></ng-template>
      </ui-stepper>
    `
  })
};
