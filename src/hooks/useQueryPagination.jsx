import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
export const usePagination = (
  queryKey,
  fetchFn,
  {
    initialPage = 1,
    initialPageSize = 10,
    additionalQueryParams = {},
    queryOptions = {},
  } = {}
) => {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const fullQueryKey = [
    ...queryKey,
    { page, pageSize, ...additionalQueryParams },
  ];
  const queryResult = useQuery({
    queryKey: fullQueryKey,
    queryFn: () => fetchFn({ page, pageSize, ...additionalQueryParams }),
    ...queryOptions,
  });
  const { data, isLoading, isError, error } = queryResult;
 
  const totalItems = data?.pagination?.total;
  
  const totalPages = data?.pagination?.total_pages;
  const currentPage = page;
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;
  const goToPage = (newPage) => {
    setPage(Math.min(Math.max(1, newPage), totalPages));
  };

  const nextPage = () => {
    if (hasNextPage) {
      goToPage(page + 1);
    }
  };

  const previousPage = () => {
    if (hasPreviousPage) {
      goToPage(page - 1);
    }
  };

  const changePageSize = (newSize) => {
    setPageSize(newSize);

    setPage(1);
  };
    return {
        data: {
            data: data?.data,
            pagination: {
                total: totalItems,
                totalPages,
                currentPage,
                pageSize,
                hasNextPage,
                hasPreviousPage,
                
            }
        },
        isLoading,
        isError,
        error,
        page,
        pageSize,
       
        goToPage,
        nextPage,
        previousPage,
        changePageSize,
        queryResult
    }
};
