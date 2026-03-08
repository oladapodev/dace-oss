// This file sets up the testing environment
import { vi } from 'vitest';

// Mock browser APIs if needed
global.IntersectionObserver = vi.fn();
