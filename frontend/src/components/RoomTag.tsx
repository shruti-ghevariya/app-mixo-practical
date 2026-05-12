import React from 'react';
import { Tag } from 'antd';
import type { RoomName } from '../types/booking';

interface RoomTagProps {
  room: RoomName;
  size?: 'small' | 'default';
}

const roomConfig: Record<RoomName, { color: string; label: string }> = {
  blue: { color: '#1677ff', label: 'Blue Room' },
  yellow: { color: '#faad14', label: 'Yellow Room' },
  red: { color: '#ff4d4f', label: 'Red Room' },
};

const RoomTag: React.FC<RoomTagProps> = ({ room, size = 'default' }) => {
  const config = roomConfig[room];
  return (
    <Tag
      color={config.color}
      style={{
        fontSize: size === 'small' ? 12 : 14,
        padding: size === 'small' ? '0 6px' : '2px 10px',
        borderRadius: 6,
        fontWeight: 600,
      }}
    >
     {config.label}
    </Tag>
  );
};

export default RoomTag;
