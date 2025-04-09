"use client";

import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

type PaginationWithControlsProps = {
    total?: number;
    page?: number;
    perPage?: number;
    onPageChange?(page: number): void;
};

export default function PaginationWithControls({
    onPageChange = () => {},
    page = 1,
    perPage = 10,
    total = 1,
}: PaginationWithControlsProps) {
    const totalPages = Math.ceil(total / perPage);

    if (totalPages <= 1) return null;

    const isPrevDisabled = page === 1;
    const isNextDisabled = page === totalPages;

    const onPrevClick = () => onPageChange(Math.max(page - 1, 1));
    const onNextClick = () => onPageChange(Math.min(page + 1, totalPages));

    if (totalPages <= 7)
        return (
            <Pagination className="mt-4">
                <PaginationItem>
                    <PaginationPrevious onClick={onPrevClick} isDisabled={isPrevDisabled} />
                </PaginationItem>
                <PaginationContent>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <PageItem key={`pagination-${i}`} activePage={page} page={i + 1} onPageChange={onPageChange} />
                    ))}
                </PaginationContent>
                <PaginationItem>
                    <PaginationNext onClick={onNextClick} isDisabled={isNextDisabled} />
                </PaginationItem>
            </Pagination>
        );

    const middleStart = Math.max(Math.min(page - 1, totalPages - 4), page > 3 ? page - 1 : 3);
    const middleEnd = Math.min(Math.max(page + 1, 5), page < totalPages - 2 ? page + 1 : totalPages - 2);
    const middlePages = Array.from({ length: middleEnd - middleStart + 1 }, (_, i) => middleStart + i);

    return (
        <Pagination className="mt-4">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious onClick={onPrevClick} isDisabled={isPrevDisabled} />
                </PaginationItem>

                <PageItem page={1} activePage={page} onPageChange={onPageChange} />

                {page > 3 ? (
                    <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem>
                ) : (
                    <PageItem page={2} activePage={page} onPageChange={onPageChange} />
                )}

                {middlePages.map((p) => (
                    <PageItem key={`page-${p}`} page={p} activePage={page} onPageChange={onPageChange} />
                ))}

                {page < totalPages - 2 ? (
                    <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem>
                ) : (
                    <PageItem page={totalPages - 1} activePage={page} onPageChange={onPageChange} />
                )}

                <PageItem page={totalPages} activePage={page} onPageChange={onPageChange} />

                <PaginationItem>
                    <PaginationNext onClick={onNextClick} isDisabled={isNextDisabled} />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}

const PageItem = ({
    page,
    activePage,
    isDisabled = false,
    onPageChange = () => {},
}: {
    page: number;
    activePage: number;
    isDisabled?: boolean;
    onPageChange?: (page: number) => void;
}) => {
    const isActive = activePage === page;
    return (
        <PaginationItem>
            <PaginationLink
                onClick={() => (isActive ? {} : onPageChange(page))}
                isDisabled={isDisabled}
                isActive={isActive}
            >
                {page}
            </PaginationLink>
        </PaginationItem>
    );
};
