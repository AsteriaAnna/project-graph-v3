import { AppProvider } from './context/AppContext';
import { GraphCanvas } from './components/Graph/GraphCanvas';
import { DetailPanel } from './components/DetailPanel/DetailPanel';

function App() {
  return (
    <AppProvider>
      <div className="w-full h-screen flex">
        <GraphCanvas />
        <DetailPanel />
      </div>
    </AppProvider>
  );
}

export default App;
