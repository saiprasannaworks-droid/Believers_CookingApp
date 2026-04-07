// React hooks
import { useEffect, useState } from "react";

// Returns a page size that fits the current grid layout cleanly
function useResponsivePageSize() {
  const getPageSize = () => {
    const width = window.innerWidth;

    if (width >= 1536) return 25; // 5 columns × 5 rows
    if (width >= 1280) return 12; // 4 columns × 3 rows
    if (width >= 640) return 6;   // 2 columns × 3 rows
    return 4;                     // 1 column × 4 rows
  };

  const [pageSize, setPageSize] = useState(getPageSize);

  useEffect(() => {
    const handleResize = () => {
      setPageSize(getPageSize());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return pageSize;
}

export default useResponsivePageSize;