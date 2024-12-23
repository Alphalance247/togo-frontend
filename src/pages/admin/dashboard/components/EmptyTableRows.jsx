import React from 'react';

const EmptyTableRows = ({ totalItems }) => {
  return (
    <>
      {[...Array(12 - totalItems)].map((_, index) => (
        <tr key={`empty-${index}`} className="border-b border-gray-200 h-[50px]">
          <td className="py-2 px-4 w-[30%]">&nbsp;</td>
          <td className="py-2 px-4 w-[20%]">&nbsp;</td>
        </tr>
      ))}
    </>
  );
};

export default EmptyTableRows;