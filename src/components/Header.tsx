import { Camera } from "lucide-react";

export default function Header() {
    return (
        <header className="relative overflow-hidden bg-gradient-to-r from-primary via-primary/90 to-primary/80 text-primary-foreground">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />
            <div className="container mx-auto px-4 py-16 relative">
                <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm">
                        <Camera className="w-8 h-8" />
                    </div>
                </div>
                <h1 className="text-center mb-3 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    Photo Gallery
                </h1>
                <p className="text-center text-primary-foreground/80 max-w-2xl mx-auto">
                    Explore a curated collection of stunning photography from
                    talented artists around the world
                </p>
            </div>
        </header>
    );
}
