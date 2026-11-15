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
  
  const { data: rawData, isLoading, isError, error } = queryResult;

  // Handle both paginated object responses {data: [...], pagination: {...}}
  // and plain array responses [...] from the API.
  const isArrayResponse = Array.isArray(rawData);
  const bookingsData = isArrayResponse ? rawData : rawData?.data;
  const paginationInfo = isArrayResponse
    ? {
        total: rawData.length,
        total_pages: 1,
        current_page: page,
        next: false,
        previous: false,
      }
    : rawData?.pagination;

  const totalItems = paginationInfo?.total || 0;
  const totalPages = paginationInfo?.total_pages || 1;
  const currentPage = parseInt(paginationInfo?.current_page || page);
  const hasNextPage = paginationInfo?.next || false;
  const hasPreviousPage = paginationInfo?.previous || false;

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
    data: bookingsData,
    pagination: {
      total: totalItems,
      totalPages: totalPages,
      currentPage: currentPage,
      hasNextPage: hasNextPage,
      hasPreviousPage: hasPreviousPage,
      pageSize: paginationInfo?.page_size,
      perPage: paginationInfo?.per_page,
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