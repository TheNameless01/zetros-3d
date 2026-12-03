const memoryFallback = new Map<string, string>();

const WINDOW_NAME_PREFIX = '__ZETROS_STORAGE__:';

function readWindowNameMap(): Record<string, string> {
  try {
    if (typeof window !== 'undefined' && typeof window.name === 'string' && window.name.startsWith(WINDOW_NAME_PREFIX)) {
      const parsed = JSON.parse(window.name.slice(WINDOW_NAME_PREFIX.length));
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, string>;
      }
    }
  } catch {
    // Ignore malformed window.name
  }
  return {};
}

function writeWindowNameMap(map: Record<string, string>): void {
  try {
    if (typeof window !== 'undefined') {
      window.name = WINDOW_NAME_PREFIX + JSON.stringify(map);
    }
  } catch {
    // Ignore window.name serialization errors
  }
}

export function safeGetStorageItem(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const val = window.localStorage.getItem(key);
      if (val !== null) return val;
    }
  } catch {
    // localStorage can throw SecurityError under strict file:// origin rules
  }

  const wnMap = readWindowNameMap();
  if (typeof wnMap[key] === 'string') {
    return wnMap[key];
  }

  return memoryFallback.get(key) ?? null;
}

export function safeSetStorageItem(key: string, value: string): void {
  memoryFallback.set(key, value);

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Fallback gracefully when localStorage is blocked under file://
  }

  const wnMap = readWindowNameMap();
  wnMap[key] = value;
  writeWindowNameMap(wnMap);
}
