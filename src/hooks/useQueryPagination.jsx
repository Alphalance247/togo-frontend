import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
export const usePagination = (
  queryKey,
  fetchFn,
  {
    initialPage = 1,
    initialPageSize = 10,
    initialShowType = "Pagination",
    additionalQueryParams = {},
    queryOptions = {},
  } = {}
) => {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [showType, setShowType] = useState(initialShowType);
  const handleShowType = (type) => {
    setShowType(type);
    if (type === "Scroll") {
      console.log("Scroll");
      setPageSize(999);
    } else {
      setPageSize(initialPageSize);
    }
    setPage(1);
  };

  const queryParams =
    showType === "Pagination"
      ? { page, pageSize, ...additionalQueryParams }
      : { page: 1, pageSize: 999, ...additionalQueryParams };

  const fullQueryKey = [...queryKey, { showType, ...queryParams }];

  const queryResult = useQuery({
    queryKey: fullQueryKey,
    queryFn: () => fetchFn(queryParams),
    ...queryOptions,
  });
  const { data, isLoading, isError, error } = queryResult;

  const totalItems = data?.pagination?.total;

  const totalPages = data?.pagination?.total_pages;
  const currentPage = page;
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;
  const goToPage = (newPage) => {
    if (showType === "Pagination") {
      setPage(Math.min(Math.max(1, newPage), totalPages || 1));
    }
  };

  const nextPage = () => {
    if (hasNextPage && showType === "Pagination") {
      goToPage(page + 1);
    }
  };

  const previousPage = () => {
    if (hasPreviousPage && showType === "Pagination") {
      goToPage(page - 1);
    }
  };

  const changePageSize = (newSize) => {
    if (showType === "Pagination") {
      setPageSize(newSize);
      setPage(1);
    }
  };
  return {
    data: data?.data,
    pagination: {
      total: data?.pagination?.total,
      totalPages: data?.pagination?.total_pages,
      currentPage: data?.pagination?.current_page,
      hasNextPage: data?.pagination?.next,
      hasPreviousPage: data?.pagination?.previous,
      pageSize: data?.pagination?.page_size,
      perPage: data?.pagination?.per_page,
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
    queryResult,
    showType,
    handleShowType,
  };
};
