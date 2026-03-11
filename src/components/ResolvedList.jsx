import React from 'react';

const ResolvedList = ({ resolvedTickets }) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Resolved Tasks</h2>
      
      {resolvedTickets.length === 0 ? (
        <div className="text-left py-2 text-gray-500">
          <p>No resolved tasks yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {resolvedTickets.map((ticket) => (
            <div key={ticket.id} className="p-3 hover:bg-gray-100 transition-colors" style={{ backgroundColor: '#E0E7FF' }}>
              <h4 className="font-medium text-sm text-gray-800">{ticket.title}</h4>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResolvedList;
