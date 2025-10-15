import { useInfiniteQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { fetchPhotos } from "../api/photos";
import type { Photo } from "../types/photo";
import PhotoCard from "./PhotoCard";
import { useInView } from "react-intersection-observer";
import PhotoSkeleton from "./PhotoSkeleton";

export default function PhotoList() {
    const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
        useInfiniteQuery({
            queryFn: fetchPhotos,
            queryKey: ["photos"],
            initialPageParam: 1,
            getNextPageParam: (lastPage) => lastPage.nextPage,
            staleTime: 3 * 1000,
        });

    const { ref: bottomRef, inView: bottomInView } = useInView({
        threshold: 0,
    });

    useEffect(() => {
        if (bottomInView && hasNextPage) {
            fetchNextPage();
        }
    }, [bottomInView, hasNextPage, fetchNextPage]);

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, index) => (
                    <PhotoSkeleton key={index} />
                ))}
            </div>
        );
    }

    return (
        data && (
            <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {data.pages.map((group, i) => (
                        <React.Fragment key={i}>
                            {group.data.map((photo: Photo) => (
                                <PhotoCard key={photo.id} data={photo} />
                            ))}
                        </React.Fragment>
                    ))}

                    {isFetchingNextPage &&
                        Array.from({ length: 4 }).map((_, index) => (
                            <PhotoSkeleton key={`loading-${index}`} />
                        ))}
                </div>

                <div ref={bottomRef}></div>

                {!hasNextPage && (
                    <div className="mt-6 text-center text-gray-400">
                        All photos have been downloaded 🎉
                    </div>
                )}
            </div>
        )
    );
}
