/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { Modal, Select, DatePicker, Button, Typography, Input } from 'antd';
import { CalendarOutlined, MailOutlined } from '@ant-design/icons';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import toast from 'react-hot-toast';

dayjs.extend(customParseFormat);
import type { BookingFormValues } from '../types/booking';
import { useAppDispatch, useAppSelector } from '../store';
import { createBooking, fetchAllBookings } from '../store/slices/bookingsSlice';

const { Title, Text } = Typography;

interface BookingFormModalProps {
  open: boolean;
  onClose: () => void;
}

const roomOptions = [
  { value: 'blue-room-1', label: 'Blue Room' },
  { value: 'yellow-room-1', label: 'Yellow Room' },
  { value: 'red-room-1', label: 'Red Room' },
];

const validationSchema = Yup.object().shape({
  roomID: Yup.string().required('Room is required'),
  userEmail: Yup.string().email('Invalid email').required('Email is required'),
  date: Yup.mixed().required('Date is required'),
  startTime: Yup.mixed().required('Start time is required'),
  endTime: Yup.mixed()
    .required('End time is required')
    .test('is-after-start', 'End time must be after start time', function (value) {
      const { startTime } = this.parent;
      if (!startTime || !value || !dayjs.isDayjs(startTime) || !dayjs.isDayjs(value)) return true;
      return value.isAfter(startTime);
    }),
});

const BookingFormModal: React.FC<BookingFormModalProps> = ({ open, onClose }) => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.bookings);

  const formik = useFormik({
    initialValues: {
      roomID: 'blue-room-1',
      userEmail: '',
      date: dayjs(),
      startTime: dayjs('10:00', 'HH:mm'),
      endTime: dayjs('11:00', 'HH:mm'),
    },
    validationSchema,
    onSubmit: async (values) => {
      const dateStr = values.date.format('YYYY-MM-DD');
      const startStr = values.startTime.format('HH:mm');
      const endStr = values.endTime.format('HH:mm');

      // Treat the selected local time as UTC to avoid any timezone shifts
      const startISO = `${dateStr}T${startStr}:00.000Z`;
      const endISO = `${dateStr}T${endStr}:00.000Z`;

      const payload: BookingFormValues = {
        roomID: values.roomID,
        userEmail: values.userEmail,
        startTime: startISO,
        endTime: endISO,
      };

      try {
        await dispatch(createBooking(payload)).unwrap();
        toast.success('Room booked successfully!');
        dispatch(fetchAllBookings());
        formik.resetForm();
        onClose();
      } catch (err: any) {
        const errorMsg = typeof err === 'string' ? err : 'Failed to create booking';
        toast.error(errorMsg);
      }
    },
  });

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={450}
      centered
      title={
        <div className="flex items-center gap-2">
          <CalendarOutlined className="text-indigo-600 text-xl" />
          <Title level={4} style={{ margin: 0 }}>
            New Booking
          </Title>
        </div>
      }
    >
      <form onSubmit={formik.handleSubmit} className="mt-4">
        <div className="flex flex-col gap-5">
          <div>
            <Text strong className="block mb-1.5">Select Room</Text>
            <Select
              className="w-full"
              options={roomOptions}
              value={formik.values.roomID}
              onChange={(val) => formik.setFieldValue('roomID', val)}
            />
          </div>

          <div>
            <Text strong className="block mb-1.5">Your Email</Text>
            <Input
              prefix={<MailOutlined className="text-indigo-400" />}
              name="userEmail"
              placeholder="email@example.com"
              value={formik.values.userEmail}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={formik.touched.userEmail && formik.errors.userEmail ? 'error' : undefined}
            />
            {formik.touched.userEmail && formik.errors.userEmail && (
              <Text type="danger" className="text-xs mt-1 block">{formik.errors.userEmail}</Text>
            )}
          </div>

          <div>
            <Text strong className="block mb-1.5">Date</Text>
            <DatePicker
              className="w-full"
              value={formik.values.date}
              onChange={(val) => formik.setFieldValue('date', val)}
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <Text strong className="block mb-1.5">Start Time</Text>
              <DatePicker
                picker="time"
                format="HH:mm"
                className="w-full"
                value={formik.values.startTime}
                onChange={(val) => formik.setFieldValue('startTime', val)}
                onBlur={() => formik.setFieldTouched('startTime', true)}
                needConfirm={false}
              />
            </div>
            <div className="flex-1">
              <Text strong className="block mb-1.5">End Time</Text>
              <DatePicker
                picker="time"
                format="HH:mm"
                className="w-full"
                value={formik.values.endTime}
                onChange={(val) => formik.setFieldValue('endTime', val)}
                onBlur={() => formik.setFieldTouched('endTime', true)}
                needConfirm={false}
              />
            </div>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            size="large"
            className="mt-2 h-11 bg-indigo-600 hover:bg-indigo-700 border-none rounded-lg"
          >
            Book Room
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default BookingFormModal;
