import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Layout } from '../components';
import { getReceivedPartnerBookings, cancelReceivedPartnerBooking } from '@/services/partner';
import ConfirmModal from '@/components/ui/confirm-modal';

const PartnerBookings = () => {
  const { token } = useSelector((s) => s.user);
  const qc = useQueryClient();
  const { data: bookings = [] } = useQuery({ queryKey: ['receivedPartnerBookings', token], queryFn: () => getReceivedPartnerBookings(token) });
  const list = Array.isArray(bookings) ? bookings : bookings?.results || [];

  const [pendingCancel, setPendingCancel] = useState(null);

  const confirmCancel = async () => {
    if (!pendingCancel) return;
    await cancelReceivedPartnerBooking(token, pendingCancel.id);
    qc.invalidateQueries({ queryKey: ['receivedPartnerBookings'] });
    setPendingCancel(null);
  };

  return (
    <div className='p-4'>
      <Layout pageTitle='Bookings' pageSubtitle='Passenger bookings for your schedules'>
        <div className='bg-white p-4 rounded'>
          <table className='w-full text-sm'>
            <thead>
              <tr className='text-left text-gray-500'>
                <th className='py-2'>ID</th>
                <th className='py-2'>Passenger</th>
                <th className='py-2'>Schedule</th>
                <th className='py-2'>Seats</th>
                <th className='py-2'>Total</th>
                <th className='py-2'>Status</th>
                {/* <th className='py-2'>Actions</th> */}
              </tr>
            </thead>
            <tbody>
              {list.map((b) => (
                <tr key={b.id} className='border-t'>
                  <td className='py-2'>{b.booking_id || b.id}</td>
                  <td className='py-2'>
                    {`${b.passenger.first_name || ''} ${b.passenger.last_name || ''}`.trim()}
                  </td>
                  <td className='py-2'>{b.schedule?.booking_code || b.schedule}</td>
                  <td className='py-2'>{b.seats}</td>
                  <td className='py-2'>{b.total_price}</td>
                  <td className='py-2'>{b.status}</td>
                  {/* <td className='py-2'>
                    {(b.status === 'PENDING_PAYMENT' || b.status === 'CONFIRMED') && (
                      <button onClick={() => setPendingCancel(b)} className='text-red-600 border px-2 py-1 rounded text-xs'>Cancel</button>
                    )}
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p className='text-sm text-gray-500 mt-2'>No bookings yet.</p>}
        </div>
        <ConfirmModal
          open={Boolean(pendingCancel)}
          onOpenChange={(open) => !open && setPendingCancel(null)}
          title='Cancel this booking?'
          description={pendingCancel ? ('Cancel booking ' + (pendingCancel.booking_id || pendingCancel.id) + '?') : ''}
          confirmLabel='Cancel'
          onConfirm={confirmCancel}
        />
      </Layout>
    </div>
  );
};
export default PartnerBookings;
