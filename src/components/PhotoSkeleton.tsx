export default function PhotoSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="aspect-square bg-gray-300 rounded-2xl mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
    );
}
