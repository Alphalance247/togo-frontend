import { Skeleton } from '@mui/material';

const LoadingTableRows = ({ row = 12, column = 8, width= 10 }) => {
  return (
    <>
      {[...Array(row)].map((_, index) => (
        <tr key={index} className="border-b border-gray-200">
          <td colSpan="8" className="py-2 px-4">
            <div className="flex items-center justify-between gap-4">
            {[...Array(column)].map((_, index) => (
              <Skeleton variant="text" width={`${width}%`} height={40} />
            ))}
            </div>
          </td>
        </tr>
      ))}
    </>
  );
};

export default LoadingTableRows;