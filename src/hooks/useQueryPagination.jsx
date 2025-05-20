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
      setPageSize(999);
    } else {
      setPageSize(initialPageSize);
    }
    setPage(1);
  };

  const queryParams =
    showType === "Pagination"
      ? { page, page_size: pageSize, ...additionalQueryParams }
      : { page: 1, page_size: 999, ...additionalQueryParams };

  const fullQueryKey = [...queryKey, { showType, ...queryParams }];

  const queryResult = useQuery({
    queryKey: fullQueryKey,
    queryFn: () => fetchFn(queryParams),
    ...queryOptions,
  });
  
  const { data, isLoading, isError, error } = queryResult;

  const totalItems = data?.pagination?.total || 0;
  const totalPages = data?.pagination?.total_pages || 1;
  const currentPage = parseInt(data?.pagination?.current_page || page);
  const hasNextPage = data?.pagination?.next || false;
  const hasPreviousPage = data?.pagination?.previous || false;

  const goToPage = (newPage) => {
    if (showType === "Pagination") {
      const pageNumber = parseInt(newPage);
      if (!isNaN(pageNumber)) {
        setPage(Math.min(Math.max(1, pageNumber), totalPages || 1));
      }
    }
  };

  const nextPage = () => {
    if (hasNextPage && showType === "Pagination") {
      goToPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (hasPreviousPage && showType === "Pagination") {
      goToPage(currentPage - 1);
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
      total: totalItems,
      totalPages: totalPages,
      currentPage: currentPage,
      hasNextPage: hasNextPage,
      hasPreviousPage: hasPreviousPage,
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