import React, { createContext, useContext, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
	theme: "dark",
	toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	// index.html sets the class before React loads, so there is no flash
	const [theme, setTheme] = useState<Theme>(() =>
		document.documentElement.classList.contains("light") ? "light" : "dark",
	);

	const toggleTheme = () => {
		const next: Theme = theme === "dark" ? "light" : "dark";
		const apply = () => {
			document.documentElement.classList.remove("light", "dark");
			document.documentElement.classList.add(next);
			flushSync(() => setTheme(next));
			try {
				localStorage.setItem("theme", next);
			} catch {
				// storage can be blocked; the toggle still works
			}
		};

		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduce || !document.startViewTransition) apply();
		else document.startViewTransition(apply);
	};

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
