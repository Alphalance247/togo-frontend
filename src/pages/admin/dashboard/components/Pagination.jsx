import React, { useState } from "react";
export const Pagination = ({
  showType,
  handleShowType,
  total,
  per_page,
  hasPreviousPage,
  hasNextPage,
  totalPages,
  goToPage,
  nextPage,
  previousPage,
  currentPage,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  
  const generatePageNumber = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push({ value: i, isNumber: true });
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push({ value: i, isNumber: true });
        }
        pages.push({ value: "...", isNumber: false, jumpTo: Math.min(currentPage + 3, totalPages - 2) });
        pages.push({ value: totalPages, isNumber: true });
      } else if (currentPage >= totalPages - 3) {
        pages.push({ value: 1, isNumber: true });
        pages.push({ value: "...", isNumber: false, jumpTo: Math.max(totalPages - 6, 2) });
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push({ value: i, isNumber: true });
        }
      } else {
        pages.push({ value: 1, isNumber: true });
        pages.push({ value: "...", isNumber: false, jumpTo: Math.max(currentPage - 3, 2) });
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push({ value: i, isNumber: true });
        }
        pages.push({ value: "...", isNumber: false, jumpTo: Math.min(currentPage + 3, totalPages - 1) });
        pages.push({ value: totalPages, isNumber: true });
      }
    }
    return pages;
  };

  const handlePageClick = (page) => {
  
    if (page.isNumber) {
      goToPage(page.value);
    } else if (page.jumpTo) {
      goToPage(page.jumpTo);
    }
  };

  return (
    <>
      {showDropdown && (
        <div
          className="fixed bg-transparent top-0 left-0 z-40 w-full h-screen border"
          onClick={() => setShowDropdown(false)}
        ></div>
      )}
      <div className="w-full flex flex-wrap justify-between items-center gap-y-2 mt-4 bg-white py-3 px-4">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="p-3 flex rounded-[10px] relative bg-[#f3f3f3] gap-2.5 items-center !w-[132px] justify-between "
        >
          {showDropdown && (
            <div className="w-full absolute z-50 h-fit p-3 rounded-[10px] flex flex-col gap-2.5 bottom-[110%] left-0 bg-[#f3f3f3] shadow-sm">
              {["Scroll", "Pagination"].map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    handleShowType(item);
                    setShowDropdown(false);
                  }}
                  className={`w-full text-left text-[13.33px] font-normal ${
                    showType === item ? "text-[#292D32]" : "text-[#B1B1B1]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
          <span
            className="text-[13.33px]  
        text-[#B1B1B1] font-normal "
          >
            {showType === "Scroll" ? "Scroll" : "Pagination"}
          </span>
          <i
            style={{
              transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M8.00001 11.1999C7.53335 11.1999 7.06668 11.0199 6.71335 10.6666L2.36668 6.31993C2.17335 6.12659 2.17335 5.8066 2.36668 5.61326C2.56001 5.41993 2.88001 5.41993 3.07335 5.61326L7.42001 9.95993C7.74001 10.2799 8.26001 10.2799 8.58001 9.95993L12.9267 5.61326C13.12 5.41993 13.44 5.41993 13.6333 5.61326C13.8267 5.8066 13.8267 6.12659 13.6333 6.31993L9.28668 10.6666C8.93335 11.0199 8.46668 11.1999 8.00001 11.1999Z"
                fill="#292D32"
              />
            </svg>
          </i>
        </button>
        <div className="flex gap-2.5">
          {showType === "Pagination" && hasPreviousPage && (
            <button
              onClick={previousPage}
              className="px-3 py-2 flex rounded-[10px] bg-[#f3f3f3] gap-2.5 items-center justify-center"
            >
              <i className="-rotate-90">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M7.99999 4.79993C8.46666 4.79993 8.93333 4.97993 9.28666 5.33326L13.6333 9.67993C13.8267 9.87326 13.8267 10.1933 13.6333 10.3866C13.44 10.58 13.12 10.58 12.9267 10.3866L8.58001 6.03993C8.26001 5.71993 7.74001 5.71993 7.42001 6.03993L3.07335 10.3866C2.87999 10.58 2.56001 10.58 2.36668 10.3866C2.17335 10.1933 2.17335 9.87326 2.36668 9.67993L6.71335 5.33326C7.06668 4.97993 7.53335 4.79993 7.99999 4.79993Z"
                    fill="#292D32"
                  />
                </svg>
              </i>
            </button>
          )}

          {showType === "Pagination" && (
            <div className="flex flex-wrap gap-2.5">
              {generatePageNumber()?.map((page, index) => (
                <button
                  key={index}
                  onClick={() => handlePageClick(page)}
                  className={`px-3 py-2 text-base flex rounded-[10px] text-[rgba(0,_0,_0,_0.5)] font-normal gap-2.5 items-center justify-center ${
                    page.isNumber && page.value === currentPage ? "!text-[#292D32] bg-[#f3f3f3]" : ""
                  }`}
                >
                  {page.value}
                </button>
              ))}
            </div>
          )}
          {showType === "Pagination" && hasNextPage && (
            <button
              onClick={nextPage}
              className="px-3 py-2 flex rounded-[10px] bg-[#f3f3f3] gap-2.5 items-center justify-center"
            >
              <i className="-rotate-90">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M8.00001 11.1999C7.53335 11.1999 7.06668 11.0199 6.71335 10.6666L2.36668 6.31993C2.17335 6.12659 2.17335 5.8066 2.36668 5.61326C2.56001 5.41993 2.88001 5.41993 3.07335 5.61326L7.42001 9.95993C7.74001 10.2799 8.26001 10.2799 8.58001 9.95993L12.9267 5.61326C13.12 5.41993 13.44 5.41993 13.6333 5.61326C13.8267 5.8066 13.8267 6.12659 13.6333 6.31993L9.28668 10.6666C8.93335 11.0199 8.46668 11.1999 8.00001 11.1999Z"
                    fill="#292D32"
                  />
                </svg>
              </i>
            </button>
          )}
        </div>

        <p className="text-[11.11px] text-[#B1B1B1] font-normal">
          {showType === "Scroll"
            ? `Showing ${total} results`
            : `Showing ${per_page} of ${total} results`}
        </p>
      </div>
    </>
  );
};