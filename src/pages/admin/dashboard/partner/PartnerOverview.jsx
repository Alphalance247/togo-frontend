import React from 'react';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { Layout } from '../components';
import { getPartnerRoutes, getPartnerSchedules, getReceivedPartnerBookings } from '@/services/partner';

const PartnerOverview = () => {
  const { token } = useSelector((s) => s.user);
  const { data: routes = [] } = useQuery({ queryKey: ['partnerRoutes', token], queryFn: () => getPartnerRoutes(token) });
  const { data: schedules = [] } = useQuery({ queryKey: ['partnerSchedules', token], queryFn: () => getPartnerSchedules(token) });
  const { data: bookings = [] } = useQuery({ queryKey: ['receivedPartnerBookings', token], queryFn: () => getReceivedPartnerBookings(token) });
  const r = Array.isArray(routes) ? routes : routes?.results || [];
  const s = Array.isArray(schedules) ? schedules : schedules?.results || [];
  const b = Array.isArray(bookings) ? bookings : bookings?.results || [];

  return (
    <div className='p-4'>
      <Layout pageTitle='Overview' pageSubtitle='Partner transportation summary'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <div className='bg-white p-4 rounded'><p className='text-sm text-gray-500'>Routes</p><p className='text-2xl font-bold'>{r.length}</p></div>
          <div className='bg-white p-4 rounded'><p className='text-sm text-gray-500'>Schedules</p><p className='text-2xl font-bold'>{s.length}</p></div>
          <div className='bg-white p-4 rounded'><p className='text-sm text-gray-500'>Bookings</p><p className='text-2xl font-bold'>{b.length}</p></div>
        </div>
      </Layout>
    </div>
  );
};
export default PartnerOverview;
