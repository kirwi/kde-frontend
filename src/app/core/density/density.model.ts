export interface GridSpec {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  cellSize: number;
}

export interface DensitySnapshot {
  spec: GridSpec;
  density: Float64Array; // mirrors Vector[Double]
}
