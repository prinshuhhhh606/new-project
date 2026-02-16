import { Route, Router } from 'wouter';
import Portfolio from './pages/Portfolio';

function App() {
  return (
    <Router>
      <Route path="/" component={Portfolio} />
    </Router>
  );
}

export default App;
