import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
 
import Toast from "./components/Toast";
import Header from "./components/Header";
import WeatherInfo from "./components/WeatherInfo";

import { WeatherProvider } from "./contexts/weatherContext";

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <WeatherProvider>
                <Header />
                <WeatherInfo />
                <Toast />
            </WeatherProvider>
        </QueryClientProvider>
    );
}

export default App;
