import { Outlet } from "react-router";
import Header from "../components/Header";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
            <Header />

            <main className="container mx-auto px-4 py-12">
                <Outlet />
            </main>
        </div>
    );
}
