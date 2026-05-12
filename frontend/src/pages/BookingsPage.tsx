/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Typography, Card, Row, Col, Statistic, Tabs } from 'antd';
import { PlusOutlined, CalendarOutlined, MailOutlined, ClockCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
import { useAppDispatch, useAppSelector } from '../store';
import { fetchAllBookings, setSelectedRoom } from '../store/slices/bookingsSlice';
import type { Booking } from '../types/booking';
import RoomTag from '../components/RoomTag';
import BookingFormModal from '../components/BookingFormModal';

const { Title, Text } = Typography;

const BookingsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { bookings, loading, selectedRoom } = useAppSelector((state) => state.bookings);
  const [modalOpen, setModalOpen] = useState(false);
  useEffect(() => {
    dispatch(fetchAllBookings());
  }, [dispatch]);

  const columns: ColumnsType<Booking> = [
    {
      title: 'Room',
      dataIndex: 'roomID',
      key: 'roomID',
      render: (id: string) => {
        const roomName = id.split('-')[0] as any;
        return <RoomTag room={roomName} />;
      },
    },
    {
      title: 'User Email',
      dataIndex: 'userEmail',
      key: 'userEmail',
      render: (email: string) => (
        <Space>
          <MailOutlined style={{ color: '#6366f1' }} />
          <Text>{email}</Text>
        </Space>
      ),
    },
    {
      title: 'Date',
      key: 'date',
      render: (_, record) => (
        <Space>
          <CalendarOutlined style={{ color: '#10b981' }} />
          <Text>{dayjs.utc(record.startTime).format('DD MMM YYYY')}</Text>
        </Space>
      ),
    },
    {
      title: 'Time Slot',
      key: 'timeSlot',
      render: (_, record) => (
        <Space>
          <ClockCircleOutlined style={{ color: '#f59e0b' }} />
          <Text>
            {dayjs.utc(record.startTime).format('HH:mm')} – {dayjs.utc(record.endTime).format('HH:mm')}
          </Text>
        </Space>
      ),
    },
  ];

  // Filtered bookings based on selected room
  const filteredBookings = selectedRoom === 'all'
    ? bookings
    : bookings.filter(b => b.roomID.startsWith(selectedRoom));

  // Stats
  const roomStats = bookings.reduce((acc, b) => {
    const name = b.roomID.split('-')[0];
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const tabItems = [
    { key: 'all', label: 'All Rooms' },
    { key: 'blue', label: 'Blue Room' },
    { key: 'yellow', label: 'Yellow Room' },
    { key: 'red', label: 'Red Room' },
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <Title level={2} style={{ margin: 0 }}>Meeting Room Booking System</Title>
        </div>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={() => dispatch(fetchAllBookings())}>Refresh</Button>
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={() => setModalOpen(true)}
            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', border: 'none' }}
          >
            Book Room
          </Button>
        </Space>
      </div>

      <Row gutter={24} style={{ marginBottom: '32px' }}>
        <Col span={8}>
          <Card bordered={false} className="stat-card" style={{ background: '#eff6ff' }}>
            <Statistic title="Blue Room" value={roomStats['blue'] || 0} valueStyle={{ color: '#1d4ed8' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} className="stat-card" style={{ background: '#fffbeb' }}>
            <Statistic title="Yellow Room" value={roomStats['yellow'] || 0} valueStyle={{ color: '#b45309' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} className="stat-card" style={{ background: '#fef2f2' }}>
            <Statistic title="Red Room" value={roomStats['red'] || 0} valueStyle={{ color: '#b91c1c' }} />
          </Card>
        </Col>
      </Row>

      <Card
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <span>Booking Dashboard</span>
            <Tabs
              activeKey={selectedRoom}
              onChange={(key) => dispatch(setSelectedRoom(key))}
              items={tabItems}
              style={{ marginBottom: -16 }}
            />
          </div>
        }
        bordered={false}
        style={{ boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
      >
        <Table
          columns={columns}
          dataSource={filteredBookings}
          rowKey="_id"
          loading={loading}
          pagination={{ pageSize: 8 }}
          locale={{ emptyText: 'No bookings found for this room' }}
        />
      </Card>

      <BookingFormModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default BookingsPage;
