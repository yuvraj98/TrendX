import { create } from 'zustand';

export const useUIStore = create((set) => ({
    isSidebarOpen: true,
    theme: 'light', // Default theme
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    setTheme: (theme) => {
        set({ theme });
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    },
}));
