import { LanguageProvider } from "@/context/LanguageContext";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const SplashPage = lazy(() => import("@/pages/Splash"));
const WelcomePage = lazy(() => import("@/pages/Welcome"));
const HomePage = lazy(() => import("@/pages/Home"));
const DiseasePage = lazy(() => import("@/pages/Disease"));
const CropPage = lazy(() => import("@/pages/Crop"));
const ReportsPage = lazy(() => import("@/pages/Reports"));
const ProfilePage = lazy(() => import("@/pages/Profile"));

const rootRoute = createRootRoute({
  component: () => (
    <LanguageProvider>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </LanguageProvider>
  ),
});

const splashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: SplashPage,
});

const welcomeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/welcome",
  component: WelcomePage,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/home",
  component: HomePage,
});

const diseaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/disease",
  component: DiseasePage,
});

const cropRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/crop",
  component: CropPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: ReportsPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});

const routeTree = rootRoute.addChildren([
  splashRoute,
  welcomeRoute,
  homeRoute,
  diseaseRoute,
  cropRoute,
  reportsRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
