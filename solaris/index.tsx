
import { AppState, Phase } from './types';
import { renderApp } from './App';

export const state: AppState = {
  theme: 'dark',
  phase: Phase.HOME,
  definitionsPool: [],
  selectedDefIds: new Set(),
  semanticSpace: new Set(),
  essentialsReached: new Set(),
  classifications: {},
  showDatabase: false,
  currentPlanetIndex: 0,
  scenarioClassifications: {},
};

export function updateState(patch: Partial<AppState>) {
  Object.assign(state, patch);
  renderApp();
}

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});
