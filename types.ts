
export enum Phase {
  HOME = 0,
  DISTILLATION = 1,
  REDUCTION = 2,
  PROTOCOL = 3
}

export type Theme = 'light' | 'dark';

export type Classification = 'requisito' | 'consecuencia' | 'suficiente' | 'descartado';

export interface Definition {
  id: number;
  author: string;
  text: string;
  groups: string[];
}

// Added missing SemanticGroup interface
export interface SemanticGroup {
  name: string;
  score: number;
  description: string;
  wikiUrl: string;
}

export interface PlanetObject {
  id: string;
  name: string;
  description: string;
  isLife: boolean;
  x: number; // Porcentaje posición X
  y: number; // Porcentaje posición Y
  icon: string;
}

export interface PlanetScenario {
  name: string;
  environment: string;
  objects: PlanetObject[];
  color: string;
}

export interface AppState {
  theme: Theme;
  phase: Phase;
  definitionsPool: Definition[];
  selectedDefIds: Set<number>;
  semanticSpace: Set<string>;
  essentialsReached: Set<string>;
  classifications: Record<string, Classification>;
  showDatabase: boolean;
  currentPlanetIndex: number;
  scenarioClassifications: Record<string, 'VIDA' | 'NO-VIDA'>;
}