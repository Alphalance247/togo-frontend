import React from 'react';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { Layout } from '../components';
import { getPartnerSchedule, getReceivedPartnerBookings } from '@/services/partner';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const formatScheduleDays = (schedule) => {
  const raw = schedule?.days ?? schedule?.day ?? schedule?.schedule_days ?? schedule?.day_of_week ?? schedule?.departure_days;
  if (Array.isArray(raw)) {
    if (raw.length === 0) return '';
    const names = raw.map((d) => {
      if (typeof d === 'number') return DAY_NAMES[d] ?? String(d);
      const str = String(d).trim();
      if (/^\d+$/.test(str)) return DAY_NAMES[Number(str)] ?? str;
      return str;
    });
    const unique = [...new Set(names)];
    if (unique.length === 7 || unique.some((d) => /^everyday$/i.test(String(d)))) return 'Everyday';
    return unique.join(', ');
  }
  if (raw != null && raw !== '') {
    const str = String(raw).trim();
    if (/^everyday$/i.test(str)) return 'Everyday';
    return str;
  }
  return '';
};
const PartnerScheduleDetail = () => {

  const { token } = useSelector((s) => s.user);
  const { scheduleId } = useParams();
  const { data: schedule } = useQuery({ queryKey: ['partnerSchedule', scheduleId, token], queryFn: () => getPartnerSchedule(token, scheduleId) });
  const { data: bookings = [] } = useQuery({ queryKey: ['receivedPartnerBookings', scheduleId, token], queryFn: () => getReceivedPartnerBookings(token, { schedule: scheduleId }) });
  const list = Array.isArray(bookings) ? bookings : bookings?.results || [];

  return (
    <div className='p-4'>
      <Layout pageTitle='Schedule Detail' pageSubtitle={schedule?.booking_code || ''}>
        {schedule && (
          <div className='bg-white p-4 rounded mb-4'>
            <p>Route: {schedule.route}</p>
            <p>Day(s): {formatScheduleDays(schedule)} {schedule.departure_time}</p>
            <p>Price: {schedule.price}</p>
            <p>Seats: {schedule.booked_seats}/{schedule.capacity}</p>
            <p>Status: {schedule.status}</p>
          </div>
        )}
        <div className='overflow-x-auto rounded-[11px] bg-white'>
          <table className='min-w-full'>
            <thead>
              <tr className='w-full text-gray-600 text-sm leading-normal border-b'>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Booking ID</th>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Passenger</th>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Seats</th>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Unit Price</th>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Total Price</th>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Status</th>
                <th className='py-3 px-4 text-left whitespace-nowrap'>Created At</th>
              </tr>
            </thead>
            <tbody className='text-gray-600 text-sm font-light'>
              {list.length === 0 && (
                <tr><td colSpan={7} className='py-4 px-4 text-center text-gray-500'>No bookings.</td></tr>
              )}
              {list.map((b) => (
                <tr key={b.id || b.booking_id} className='border-b border-gray-200 hover:bg-gray-100'>
                  <td className='py-3 px-4 whitespace-nowrap'>{b.booking_id || b.id}</td>
                  <td className='py-3 px-4 whitespace-nowrap'>{b.passenger_name || b.passenger}</td>
                  <td className='py-3 px-4 whitespace-nowrap'>{b.seats}</td>
                  <td className='py-3 px-4 whitespace-nowrap'>{b.unit_price}</td>
                  <td className='py-3 px-4 whitespace-nowrap'>{b.total_price}</td>
                  <td className='py-3 px-4 whitespace-nowrap'>{b.status}</td>
                  <td className='py-3 px-4 whitespace-nowrap'>{String(b.created_at || '').slice(0, 16).replace('T', ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Layout>
    </div>
  );
};
export default PartnerScheduleDetail;
