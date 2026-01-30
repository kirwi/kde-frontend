import { signal, computed } from '@angular/core';
import {DensitySnapshot} from './density.model';

const densitySnapshot = signal<DensitySnapshot | null>(null);

const hasDensity = computed(() => densitySnapshot() !== null);

const maxDensity = computed(() => {
  const s = densitySnapshot()
  if (!s) return null
  return s.density.reduce((acc, curr) => acc > curr ? acc : curr)
})

const minDensity = computed(() => {
  const s = densitySnapshot()
  if (!s) return null
  return s.density.reduce((acc, curr) => acc < curr ? acc : curr)
})

const gridBounds = computed(() => {
  const s = densitySnapshot()
  if (!s) return null
  return [s.spec.minX, s.spec.maxX, s.spec.minY, s.spec.maxY]
})

const cellSize = computed(() => {
  const s = densitySnapshot()
  if (!s) return null
  return s.spec.cellSize
})

const replaceSnapshot = (snapshot: DensitySnapshot)=> {
  densitySnapshot.set(snapshot)
}

export const densityState = {
  densitySnapshot,
  hasDensity,
  replaceSnapshot,
  gridBounds,
  cellSize
};
