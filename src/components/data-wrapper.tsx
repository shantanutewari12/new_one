import Loader from "./loader";

type DataWrapperProps<T> = {
    isLoading?: boolean;
    isError?: boolean;
    data: T;
    children: React.ReactNode;
};

export default function DataWrapper<T>({ isLoading = false, isError = false, data, children }: DataWrapperProps<T>) {
    if (isLoading)
        return (
            <div className="py-10 flex items-center justify-center">
                <Loader />
            </div>
        );

    if (isError)
        return <div className="py-10 flex items-center justify-center text-sm text-red-500">Failed to load data</div>;

    if (!data || (Array.isArray(data) && !data.length))
        return <div className="py-10 flex items-center justify-center text-sm text-gray-400">No data available</div>;

    return <>{children}</>;
}
