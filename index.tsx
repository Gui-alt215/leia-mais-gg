// index.tsx
import { registerRootComponent } from 'expo';
import App from './App';

// Isso garante que o App seja o componente raiz,
// tanto no Expo Go quanto em builds nativas.
registerRootComponent(App);
