type Listener = () => void;

let gateBlocking = false;
let heroReady = false;

const gateListeners = new Set<Listener>();
const heroListeners = new Set<Listener>();

export function isGateBlocking(): boolean {
  return gateBlocking;
}

export function setGateBlocking(next: boolean): void {
  if (gateBlocking === next) return;
  gateBlocking = next;
  gateListeners.forEach((listener) => listener());
}

export function subscribeGateBlocking(listener: Listener): () => void {
  gateListeners.add(listener);
  return () => {
    gateListeners.delete(listener);
  };
}

export function isHeroReady(): boolean {
  return heroReady;
}

export function markHeroReady(): void {
  if (heroReady) return;
  heroReady = true;
  heroListeners.forEach((listener) => listener());
}

export function subscribeHeroReady(listener: Listener): () => void {
  heroListeners.add(listener);
  return () => {
    heroListeners.delete(listener);
  };
}
