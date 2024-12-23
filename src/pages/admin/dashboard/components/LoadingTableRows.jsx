import { Skeleton } from '@mui/material';

const LoadingTableRows = ({ count = 12 }) => {
  return (
    <>
      {[...Array(count)].map((_, index) => (
        <tr key={index} className="border-b border-gray-200">
          <td colSpan="8" className="py-2 px-4">
            <div className="flex items-center justify-between gap-4">
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
              <Skeleton variant="text" width="10%" height={40} />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
};

export default LoadingTableRows;