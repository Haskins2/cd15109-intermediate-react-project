import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Vitest doesn't use globals here, so React Testing Library can't clean up
// on its own. Unmount rendered components and reset storage between tests
// so each test starts with an empty cart and nobody logged in.
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  vi.unstubAllGlobals(); // undo mockApi()'s fake fetch
});
