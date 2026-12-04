import { createContext, useContext } from 'react';
import type { ReactElement } from 'react';

export type Theme = 'light' | 'dark';

const ThemeContext = createContext<Theme>('light');

export function ThemeProvider({
    theme,
    children,
}: {
    theme: Theme;
    children: ReactElement;
}) {
    return (
        <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
    );
}

export function useTheme(): Theme {
    return useContext(ThemeContext);
}
