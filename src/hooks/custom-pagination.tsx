/* eslint-disable no-unused-vars */
import { useCallback, useRef, useState } from "react";

interface PaginationParams {
  initialPageIndex?: number;
  initialPageSize?: number;
}

interface PaginationResult<T> {
  items: T[];
  pageIndex: number;
  pageSize: number;
  totalItems: number;
  pageCount: number;
  isLoading: boolean;
  fetchData: (
    fetchFunction: (params: {
      page: number;
      limit: number;
      [key: string]: any;
    }) => Promise<any>,
    additionalParams?: Record<string, any>,
  ) => Promise<void>;
  handlePageChange: (newPage: number) => void;
  handlePageSizeChange: (newPageSize: number) => void;
  resetPagination: () => void;
}

export function usePagination<T>({
  initialPageIndex = 0,
  initialPageSize = 10,
}: PaginationParams = {}): PaginationResult<T> {
  const [items, setItems] = useState<T[]>([]);
  const [pageIndex, setPageIndex] = useState(initialPageIndex);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const additionalParamsRef = useRef<Record<string, any>>({});

  const pageCount = Math.ceil(totalItems / pageSize);

  console.log("page count", pageCount);

  const fetchData = useCallback(
    async (
      fetchFunction: (params: {
        page: number;
        limit: number;
        [key: string]: any;
      }) => Promise<any>,
      newAdditionalParams?: Record<string, any>,
    ) => {
      if (newAdditionalParams) {
        additionalParamsRef.current = {
          ...additionalParamsRef.current,
          ...newAdditionalParams,
        };
      }

      try {
        setIsLoading(true);
        const response = await fetchFunction({
          page: pageIndex + 1,
          limit: pageSize,
          ...additionalParamsRef.current,
        });

        const fetchedItems =
          response?.data?.data?.items || response?.data?.items || [];
        const totalCount =
          response?.data?.data?.pagination?.total ||
          response?.data?.pagination?.total ||
          0;

        setItems(fetchedItems);
        setTotalItems(totalCount);
      } catch (error) {
        console.error("Error fetching data:", error);
        setItems([]);
        setTotalItems(0);
      } finally {
        setIsLoading(false);
      }
    },
    [pageIndex, pageSize],
  );

  const handlePageChange = useCallback((newPage: number) => {
    setPageIndex(newPage);
  }, []);

  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setPageSize(newPageSize);
    setPageIndex(0);
  }, []);

  const resetPagination = useCallback(() => {
    setPageIndex(0);
    setPageSize(10);
  }, []);

  return {
    items,
    pageIndex,
    pageSize,
    totalItems,
    pageCount,
    isLoading,
    fetchData,
    handlePageChange,
    handlePageSizeChange,
    resetPagination,
  };
}
