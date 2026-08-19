import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Admin from "./pages/Admin";
import Account from "./pages/Account";
import About from "./pages/About";
import Home from "./pages/Home";
import Inspiration from "./pages/Inspiration";
import Socials from "./pages/Socials";

const manusAuthEnabled = import.meta.env.VITE_MANUS_AUTH_ENABLED !== "false";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/a-propos"} component={About} />
      <Route path={"/inspiration"} component={Inspiration} />
      <Route path={"/reseaux"} component={Socials} />
      {manusAuthEnabled && <Route path={"/compte"} component={Account} />}
      {manusAuthEnabled && <Route path={"/admin"} component={Admin} />}
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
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
