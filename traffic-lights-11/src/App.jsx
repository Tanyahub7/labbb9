import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TrafficLightsProvider } from "./context/TrafficLightsContext";
import Header from "./components/Header";
import TrafficLights from "./components/TrafficLights";
import StatsBar from "./components/StatsBar";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage"; // Не забудь створити цей файл або прибрати імпорт

function App() {
  return (
    <TrafficLightsProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-base-100 p-4 flex flex-col items-center">
          <div className="w-full max-w-5xl">
            <Header />
            
            <Routes>
              <Route path="/" element={<Home />} />
              
              <Route path="/vertical" element={
                <div className="flex flex-col items-center gap-8">
                  <h2 className="text-3xl font-bold text-accent">Вертикальний режим</h2>
                  <StatsBar />
                  <TrafficLights type="vertical" isHorizontal={false} />
                </div>
              } />

              <Route path="/horizontal" element={
                <div className="flex flex-col items-center gap-8">
                   <h2 className="text-3xl font-bold text-accent">Горизонтальний режим</h2>
                   <StatsBar />
                  <TrafficLights type="horizontal" isHorizontal={true} />
                </div>
              } />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </TrafficLightsProvider>
  );
}

export default App;