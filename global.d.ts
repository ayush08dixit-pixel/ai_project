// This file tells TypeScript that modules like 'react' and 'react-dom/client' exist,
// even though they are loaded via an importmap in the browser and not from node_modules.
// This resolves "Cannot find module" errors in the local development environment.
// FIX: Expanded the module declaration for 'react' to provide minimal types for hooks and events.
declare module 'react' {
    // Minimal type definitions to allow compilation without @types/react.
    // These are not complete and only cover what's used in this project.

    // Base event type with properties used in the app.
    interface SyntheticEvent<T> {
        target: EventTarget & T;
        preventDefault(): void;
        stopPropagation(): void;
    }

    export interface ChangeEvent<T = Element> extends SyntheticEvent<T> {}
    
    export interface DragEvent<T = Element> extends SyntheticEvent<T> {
        dataTransfer: DataTransfer;
    }

    // A simple type for SVGProps is enough to satisfy the compiler.
    export interface SVGProps<T> extends Record<string, any> {}

    // Declare hooks used in the project to allow for named imports.
    export function useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prevState: S) => S)) => void];
    export function useRef<T>(initialValue: T | null): { current: T | null };
    export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
    export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: any[]): T;

    // Default export for `import React from 'react';` and things like <React.StrictMode>
    const React: {
        StrictMode: any;
        [key: string]: any;
    };
    export default React;
}

declare module 'react-dom/client';
declare module 'react/jsx-runtime';

// Add a basic definition for JSX to avoid errors when @types/react is not installed.
// This is necessary for environments using import maps without local node_modules.
declare namespace JSX {
  interface IntrinsicElements {
    // Allows any HTML tag with any props.
    [elemName: string]: any;
  }
}

// Ensures TypeScript knows about the `aistudio` object, which is injected
// by the hosting environment for API key management.
interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}

// Augment the global Window interface directly. This is valid in a global script file.
interface Window {
  aistudio?: AIStudio;
}
