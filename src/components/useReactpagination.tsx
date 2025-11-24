import { useState } from "react";

export default function useReactpagination(initialPage: number): [number, (page: number) => void] {
  const [page, setPage] = useState<number>(initialPage);

  return [page, setPage];
}
