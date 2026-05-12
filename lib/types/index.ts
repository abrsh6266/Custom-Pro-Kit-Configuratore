// Equipment types
export type BladeType = 'offensive' | 'allround' | 'defensive';
export type BladeMaterial = 'carbon' | 'wood';
export type RubberType = 'offensive' | 'allround' | 'defensive';
export type RubberSurface = 'inverted' | 'long-pips' | 'short-pips' | 'anti';
export type RubberColor = 'red' | 'black';
export type BalanceType = 'blade-heavy' | 'balanced' | 'handle-heavy';

export interface Blade {
  id: string;
  name: string;
  brand: string;
  type: BladeType;
  style: string;
  speed: number;
  spin: number;
  control: number;
  weight: number;
  thickness: number;
  plies: number;
  material: BladeMaterial;
  image: string;
  price: number;
  compatibleRubbers: RubberType[];
  tags: string[];
  description: string;
}

export interface Rubber {
  id: string;
  name: string;
  brand: string;
  type: RubberType;
  surface: RubberSurface;
  color: RubberColor;
  speed: number;
  spin: number;
  control: number;
  weight: number;
  thickness: number;
  hardness: number;
  image: string;
  price: number;
  compatibleBlades: BladeType[];
  tags: string[];
  description: string;
}

// Calculated performance stats
export interface PerformanceStats {
  speed: number;
  spin: number;
  control: number;
  totalWeight: number;
  balance: BalanceType;
}

// Builder configuration state
export interface BuilderConfiguration {
  blade: Blade | null;
  forehandRubber: Rubber | null;
  backhandRubber: Rubber | null;
}

// Validation
export interface ValidationError {
  field: 'blade' | 'forehandRubber' | 'backhandRubber' | 'combination';
  message: string;
  code: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Saved configuration (API / DB)
export interface SavedConfiguration {
  id: string;
  slug: string;
  name: string | null;
  bladeId: string;
  forehandRubberId: string;
  backhandRubberId: string;
  speed: number;
  spin: number;
  control: number;
  totalWeight: number;
  balance: string;
  createdAt: string;
  updatedAt: string;
}

export interface SaveConfigurationPayload {
  name?: string;
  bladeId: string;
  forehandRubberId: string;
  backhandRubberId: string;
  speed: number;
  spin: number;
  control: number;
  totalWeight: number;
  balance: string;
}

// API responses
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Zustand store
export interface BuilderStore {
  blade: Blade | null;
  forehandRubber: Rubber | null;
  backhandRubber: Rubber | null;
  stats: PerformanceStats | null;
  validationErrors: ValidationError[];
  isSaving: boolean;
  savedSlug: string | null;
  configName: string;
  setBlade: (blade: Blade | null) => void;
  setForehandRubber: (rubber: Rubber | null) => void;
  setBackhandRubber: (rubber: Rubber | null) => void;
  setConfigName: (name: string) => void;
  reset: () => void;
}
