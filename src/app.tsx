import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import "./app.css";
import Header from "./components/Header";
import { ThemeProvider } from "./components/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <Router
        root={(props) => (
          <main class="min-h-screen transition-colors duration-200 ease-in-out dark:bg-slate-900">
            <div class="max-w-4xl mx-auto">
              <Header />
              <div class="py-4 px-4">
                <Suspense>
                  <div class="prose prose-slate prose-a:text-slate-600 prose-a:underline-offset-4 prose-a:decoration-slate-600 max-w-none dark:prose-invert">
                    {props.children}
                  </div>
                </Suspense>
              </div>
            </div>
          </main>
        )}
      >
        <FileRoutes />
      </Router>
    </ThemeProvider>
  );
}
