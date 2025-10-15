import { useQuery } from "@tanstack/react-query";
import { Download, ExternalLink, Hash, Ruler, User } from "lucide-react";
import { useParams } from "react-router";
import { fetchPhotoById } from "../api/photos";

export default function PhotoDetail() {
    const params = useParams();

    const { data: photo, isLoading } = useQuery({
        queryFn: () => fetchPhotoById(params.id!),
        queryKey: ["photo", params.id],
    });

    console.log(photo);

    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto my-10 p-6 md:p-8 bg-background rounded-2xl shadow-sm overflow-hidden border border-border/50 animate-pulse">
                <div className="h-96 bg-muted rounded-lg mb-6" />
                <div className="h-8 bg-muted rounded w-1/3 mb-4" />
                <div className="h-6 bg-muted rounded w-1/4 mb-8" />
                <div className="grid grid-cols-2 gap-4">
                    <div className="h-20 bg-muted rounded-lg" />
                    <div className="h-20 bg-muted rounded-lg" />
                </div>
                <div className="flex flex-wrap gap-3 pt-2 mt-6">
                    <div className="h-10 bg-muted rounded-lg w-40" />
                    <div className="h-10 bg-muted rounded-lg w-40" />
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto my-10 bg-background rounded-2xl shadow-sm overflow-hidden border border-border/50">
            <div className="relative overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                <img
                    src={`${photo.download_url}?w=1200`}
                    alt={photo.title}
                    className="w-full h-auto max-h-[60vh] object-contain relative"
                />
            </div>

            <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold mb-2">
                            {photo.title}
                        </h1>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="p-1.5 bg-primary/10 rounded-full">
                                <User className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span>Photograph by {photo.author}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-border/50">
                        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                            <Ruler className="w-4 h-4" />
                            <span>Dimensions</span>
                        </div>
                        <p>
                            {photo.width} × {photo.height}px
                        </p>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-border/50">
                        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                            <Hash className="w-4 h-4" />
                            <span>Photo ID</span>
                        </div>
                        <p>#{photo.id}</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                    <a
                        href={photo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                    >
                        <ExternalLink className="w-4 h-4" />
                        View on Unsplash
                    </a>
                    <a
                        href={photo.download_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
                    >
                        <Download className="w-4 h-4" />
                        Download
                    </a>
                </div>
            </div>
        </div>
    );
}
