import { create } from 'zustand';

interface SafariState {
  hydrated: boolean;
  hydrate: () => Promise<void>;
}

export const useSafariStore = create<SafariState>((set) => ({
  hydrated: false,
  hydrate: async () => {
    set({ hydrated: true });
  },
}));
