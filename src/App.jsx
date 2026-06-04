// ============================================================
// SIRA — App.jsx
// Componente raíz: Provider + Router + Layout + Assistant
// ============================================================

import { BrowserRouter } from 'react-router-dom';
import { RiskProvider } from '@/context/RiskContext';
import { MainLayout } from '@/components/layout/MainLayout';
import { AppRouter } from '@/routes/AppRouter';
import { AssistantButton } from '@/components/assistant/AssistantButton';

/**
 * Componente raíz de la aplicación SIRA.
 * Estructura:
 * BrowserRouter
 *   └── RiskProvider (estado global)
 *       └── MainLayout (sidebar + header)
 *           └── AppRouter (páginas según ruta)
 *       └── AssistantButton (FAB flotante global)
 */
function App() {
  return (
    <BrowserRouter>
      <RiskProvider>
        <MainLayout>
          <AppRouter />
        </MainLayout>
        {/* El Assistant es global y flota sobre todo el contenido */}
        <AssistantButton />
      </RiskProvider>
    </BrowserRouter>
  );
}

export default App;
