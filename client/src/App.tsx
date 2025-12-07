import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import PlatformDetails from "./pages/PlatformDetails";
import Gifted from "./pages/Gifted";
import AiVr from "./pages/AiVr";
import MyCountryTour from "./pages/MyCountryTour";
import ARVRExperience from "./pages/ARVRExperience";
import RobotReport from "./pages/RobotReport";


function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/platforms" component={PlatformDetails} />
      <Route path="/gifted" component={Gifted} />
      <Route path="/ai-vr" component={AiVr} />
      <Route path="/country-tour" component={MyCountryTour} />
      <Route path="/ar-vr" component={ARVRExperience} />
      <Route path="/robot" component={RobotReport} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
