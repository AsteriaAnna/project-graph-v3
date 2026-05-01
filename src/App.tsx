import { AppProvider } from './context/AppContext';
import { GraphCanvas } from './components/Graph/GraphCanvas';
import { DetailPanel } from './components/DetailPanel/DetailPanel';
import { FeatureFlagPanel } from './components/FeatureFlagPanel';

function App() {
  return (
    <AppProvider>
      <div className="w-full h-screen flex">
        <GraphCanvas />
        <DetailPanel />
      </div>
      {import.meta.env.DEV && <FeatureFlagPanel />}
    </AppProvider>
  );
}

export default App;
