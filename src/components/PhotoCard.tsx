import { NavLink } from "react-router";
import type { Photo } from "../types/photo";
import { User } from "lucide-react";

export default function PhotoCard({ data }: { data: Photo }) {
    return (
        <NavLink
            to={`photos/${data.id}`}
            className="group cursor-pointer relative overflow-hidden rounded-2xl bg-card shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
        >
            <div className="aspect-square relative overflow-hidden">
                <img
                    src={`${data.download_url}?w=500&h=500`}
                    alt={`Photo by ${data.author}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 text-white">
                        <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                            <User className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="truncate opacity-90">{data.author}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Info Bar */}
            <div className="p-4 bg-gradient-to-b from-card to-card/50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-muted-foreground truncate flex-1">
                        {data.author}
                    </p>
                </div>
            </div>

            {/* Shimmer Effect on Hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
        </NavLink>
    );
}
