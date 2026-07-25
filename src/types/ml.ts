export interface DataPoint2D {
  x: number;
  y: number;
  label?: number; // 0 or 1 for classification
  cluster?: number; // cluster index
}

export interface LineParams {
  weight: number;
  bias: number;
}

export interface ConfusionMatrixData {
  tp: number;
  fp: number;
  fn: number;
  tn: number;
}

export interface NeuralNode {
  id: string;
  layer: number;
  bias: number;
  activation: 'linear' | 'relu' | 'sigmoid' | 'softmax';
  outputValue?: number;
}

export interface NeuralLink {
  source: string;
  target: string;
  weight: number;
}

export interface RLCell {
  x: number;
  y: number;
  type: 'empty' | 'wall' | 'trap' | 'goal';
  qValues: { up: number; down: number; left: number; right: number };
}
