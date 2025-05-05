import React from 'react';

const EmptyTableRows = ({ totalItems, showType }) => {
  const minRows = 10;
  const rowsToShow =
    showType === "Scroll"
      ? // In scroll mode, only add enough rows to ensure the table has good scrolling space
        Math.max(0, Math.min(20, minRows - totalItems))
      : // In pagination mode, always ensure at least 10 rows total
        Math.max(0, minRows - totalItems);

  return (
    <>
      {[...Array(rowsToShow)].map((_, index) => (
        <tr
          key={`empty-${index}`}
          className="border-b border-gray-200 h-[50px]"
        >
          <td className="py-2 px-4 w-[30%]">&nbsp;</td>
          <td className="py-2 px-4 w-[20%]">&nbsp;</td>
        </tr>
      ))}
    </>
  );
};

export default EmptyTableRows;