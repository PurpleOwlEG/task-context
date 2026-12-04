import { useState } from 'react';
import { ThemeProvider, useTheme } from './Context';
import type { Theme } from './Context';
import { data } from './data';
import type { IItem } from './data';
import './styles.css';

export function App() {
    const [currentTheme, setCurrentTheme] = useState<Theme>('light');

    function changeTheme() {
        setCurrentTheme((theme) => (theme === 'light' ? 'dark' : 'light'));
    }

    const className = `app app_${currentTheme}`;
    return (
        <ThemeProvider theme={currentTheme}>
            <div className={className}>
                <button onClick={changeTheme}>Toggle theme</button>
                <List items={data} />
            </div>
        </ThemeProvider>
    );
}

function List({ items }: { items: IItem[] }) {
    return (
        <div>
            {items.map((item) => (
                <ListItem key={item.id} caption={item.name} />
            ))}
        </div>
    );
}

function ListItem({ caption }: { caption: string }) {
    const theme = useTheme();
    const className = `listItem listItem_${theme}`;
    return <div className={className}>{caption}</div>;
}
