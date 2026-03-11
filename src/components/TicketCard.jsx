import React from 'react';
import { Calendar } from 'lucide-react';

const TicketCard = ({ ticket, onTicketClick }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-white text-[#F83044] font-bold';
      case 'MEDIUM':
        return 'bg-white text-[#FEBB0C] font-bold';
      case 'LOW':
        return 'bg-white text-[#02A53B] font-bold';
      default:
        return 'bg-white text-[#627382]';
    }
  };

  const getStatusButton = () => {
    if (ticket.status === 'in-progress') {
      return (
        <span className="bg-yellow-100 text-[#FEBB0C] px-3 py-1 rounded-full text-sm font-medium flex items-center">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2 flex-shrink-0"></span>
              <span>In- Progress</span>
        </span>
      );
    } else {
      return (
        <span className="bg-green-100 text-[#0B5E06] px-3 py-1 rounded-full text-sm font-medium flex items-center">
              <span className="w-2 h-2 bg-green-600 rounded-full mr-2 flex-shrink-0"></span>
              <span>Open</span>
        </span>
      );
    }
  };

  return (
    <div 
      className="border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-lg transition-shadow w-full min-h-[200px]"
      style={{ backgroundColor: '#ffffff' }}
      onClick={() => onTicketClick(ticket)}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg flex-1">{ticket.title}</h3>
        {getStatusButton()}
      </div>
      <p className="text-sm mb-3 line-clamp-2" style={{ color: '#627382' }}>{ticket.description}</p>
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <span style={{ color: '#627382' }} className="font-medium">#{(ticket.id + 1100).toString()}</span>
          <span className={`${getPriorityColor(ticket.priority)} px-2 py-1 rounded-full text-xs font-bold`}>
            {ticket.priority} PRIORITY
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span style={{ color: '#627382' }}>{ticket.customer}</span>
          <Calendar size={20} strokeWidth={1.5} style={{ color: '#627382' }} />
          <span style={{ color: '#627382', fontSize: '14px', fontWeight: '500' }}>
            {new Date(ticket.createdAt).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
