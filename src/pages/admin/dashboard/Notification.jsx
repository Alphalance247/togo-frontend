import React from 'react';
import { FaDownload } from 'react-icons/fa';
import TopBar from './components/Topbar';

function Notification() {
  return (
    <div >
             <TopBar
              pageTitle="Activity"
              pageSubtitle="Set Up Automated and Scheduled Notifications"
            />
    <div className="p-4 md:p-8 bg-white w-full max-w-[980px] h-auto md:h-[780px] poppins text-[11.33px]">
      {/* Top Filters and Download */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <div className="flex flex-wrap space-x-4 gap-y-2">
          <input
            type="text"
            placeholder="Search activity..."
            className="border border-gray-300 p-2 rounded-lg w-60"
          />
          <input
            type="text"
            placeholder="DD/MM/YYYY"
            className="border border-gray-300 p-2 rounded-lg w-30"
          />
          <input
            type="text"
            placeholder="DD/MM/YYYY"
            className="border border-gray-300 p-2 rounded-lg w-30"
          />
          <select className="border border-gray-300 p-2 rounded-lg w-30">
            <option value="All">All</option>
          </select>
          <select className="border border-gray-300 p-2 rounded-lg w-30">
            <option value="Action Type">Action Type</option>
          </select>
        </div>
        <button className="flex items-center space-x-2 bg-gray-100 text-gray-600 p-2 rounded-lg">
          <FaDownload />
          <span>Download CSV</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2 text-left">User</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Action</th>
              <th className="p-2 text-left">Event</th>
              <th className="p-2 text-left">Medium</th>
              <th className="p-2 text-left">IP Address</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            <tr className="border-b">
              <td className="p-2 text-green-500">Sade Smith</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Update</td>
              <td className="p-2">Updated email to sadesmith@tgapp.com</td>
              <td className="p-2">Dashboard</td>
              <td className="p-2">192.168.1.1</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Echo Promise</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Login</td>
              <td className="p-2">User logged in</td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            {/* Repeat the same row structure for other entries */}
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">Musa Okoye</td>
              <td className="p-2">12/12/2023</td>
              <td className="p-2">Upload</td>
              <td className="p-2 text-blue-500 underline cursor-pointer">
                Uploaded vehicle_license_renewal.pdf
              </td>
              <td className="p-2">Mobile app</td>
              <td className="p-2">192.168.1.2</td>
            </tr>
            
            {/* Add more rows as needed */}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap justify-between items-center gap-2 mt-4">
        <div className="flex items-center space-x-2">
          <span>Pagination</span>
          <select className="border border-gray-300 p-2 rounded-lg w-24">
            <option value="10">10</option>
          </select>
        </div>
        <div className="text-gray-600">1 2 3 ...</div>
        <div className="text-gray-600">1902 results</div>
      </div>
    </div>
    </div>
  );
}

export default Notification;
