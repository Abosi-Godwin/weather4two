import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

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
                    <ToastContainer />
                
            </WeatherProvider>
        </QueryClientProvider>
    );
}

export default App;
