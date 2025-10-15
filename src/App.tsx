import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import PhotoList from "./components/PhotoList";
import PhotoDetail from "./components/PhotoDetail";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
        },
    },
});

const router = createBrowserRouter([
    {
        path: "/",
        Component: Home,
        children: [
            {
                index: true,
                Component: PhotoList,
            },
            {
                path: "photos",
                children: [
                    {
                        path: ":id",
                        Component: PhotoDetail,
                    },
                ],
            },
        ],
    },
]);

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>
    );
}

export default App;
