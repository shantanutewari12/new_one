import Loader from "./loader";

type DataWrapperProps<T> = {
    isLoading?: boolean;
    isError?: boolean;
    data: T;
    children: React.ReactNode;
    noDataText?: React.ReactNode;
    errorText?: React.ReactNode;
};

export default function DataWrapper<T>({
    isLoading = false,
    isError = false,
    data,
    children,
    noDataText = "No data available",
    errorText = "Failed to load data",
}: DataWrapperProps<T>) {
    if (isLoading)
        return (
            <div className="py-10 flex items-center justify-center">
                <Loader />
            </div>
        );

    if (isError) return <div className="py-10 flex items-center justify-center text-sm text-red-500">{errorText}</div>;

    if (!data || (Array.isArray(data) && !data.length))
        return <div className="py-10 flex items-center justify-center text-sm text-gray-400">{noDataText}</div>;

    return <>{children}</>;
}
