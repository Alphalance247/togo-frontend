import React from 'react';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { Layout } from '../components';
import { getReceivedPartnerBookings } from '@/services/partner';
import PartnerBankAccount from "./PartnerBankAccount";

const PartnerRevenue = () => {
  const { token } = useSelector((s) => s.user);
  const { data: bookings = [] } = useQuery({ queryKey: ['receivedPartnerBookings', token], queryFn: () => getReceivedPartnerBookings(token) });
  const list = Array.isArray(bookings) ? bookings : bookings?.results || [];
  const confirmed = list.filter((b) => b.status === 'CONFIRMED' || b.status === 'COMPLETED');
  const total = confirmed.reduce((sum, b) => sum + (Number(b.total_price) || 0), 0);

  // aggregate by route
  const byRoute = {};
  confirmed.forEach((b) => {
    const key = b.schedule?.route?.id || b.schedule?.route || 'Unknown';
    byRoute[key] = (byRoute[key] || 0) + (Number(b.total_price) || 0);
  });

  return (
    <div className='p-4'>
      <Layout pageTitle='Revenue' pageSubtitle='Revenue from passenger bookings'>
        <div className='bg-white p-4 rounded mb-4'>
          <p className='text-lg font-semibold'>Total confirmed revenue: {total}</p>
        </div>
        <div className='bg-white p-4 rounded'>
          <h2 className='font-semibold mb-2'>By route</h2>
          <ul className='divide-y'>
            {Object.entries(byRoute).map(([route, amount]) => (
              <li key={route} className='py-2 flex justify-between'>
                <span>Route {route}</span>
                <span>{amount}</span>
              </li>
            ))}
          </ul>
          {Object.keys(byRoute).length === 0 && <p className='text-sm text-gray-500'>No revenue yet.</p>}
        </div>
      <PartnerBankAccount />
      </Layout>
    </div>
  );
};
export default PartnerRevenue;
