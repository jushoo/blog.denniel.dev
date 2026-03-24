import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import "./app.css";
import Header from "./components/Header";

export default function App() {
  return (
    <Router
      root={props => (
        <main class="min-h-screen">
          <div class="max-w-4xl mx-auto">
            <Header />
            <div class="py-4 px-4">
              <Suspense>
                <div class="prose prose-slate max-w-none">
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
  );
}
