import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { BrandLoader } from "./components/LoadingSkeletons";
import { routeTree } from "./routeTree";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const { loginStatus } = useInternetIdentity();

  // Show brand loader while the auth status is being determined
  if (loginStatus === "initializing") {
    return <BrandLoader />;
  }

  return <RouterProvider router={router} />;
}
