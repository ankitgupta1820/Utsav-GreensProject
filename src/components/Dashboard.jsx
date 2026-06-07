import React, { useState } from 'react';
import { Search, Eye, Filter, Calendar, Users, DollarSign, Award, CheckCircle, Clock, XCircle, Trash2 } from 'lucide-react';

export default function Dashboard({ inquiries, onUpdateStatus, onDeleteInquiry }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  // Filter logic
  const filteredInquiries = inquiries.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalInquiries = inquiries.length;
  const pendingCount = inquiries.filter(i => i.status === 'Pending').length;
  const confirmedCount = inquiries.filter(i => i.status === 'Confirmed').length;
  
  // Total Estimated Revenue Value (Sum of Confirmed bookings)
  const estimatedRevenue = inquiries
    .filter(i => i.status === 'Confirmed')
    .reduce((sum, item) => sum + item.totalEstimate, 0);

  return (
    <main className="py-10 px-6 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Title */}
      <div>
        <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white">
          Venue Inquiries Management
        </h2>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
          Review, filter, and manage incoming wedding, lawn, and apartment inquiries.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1 */}
        <div className="card-glass bg-white dark:bg-stone-850 p-5 flex items-center justify-between border-stone-150">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold uppercase text-stone-500 tracking-wider">Total Inquiries</span>
            <span className="text-2xl font-bold text-stone-950 dark:text-white">{totalInquiries}</span>
          </div>
          <div className="p-3 bg-stone-100 dark:bg-stone-800 rounded-lg">
            <Users className="w-5 h-5 text-stone-600 dark:text-stone-300" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="card-glass bg-white dark:bg-stone-850 p-5 flex items-center justify-between border-stone-150">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold uppercase text-stone-500 tracking-wider">Pending Review</span>
            <span className="text-2xl font-bold text-gold-600">{pendingCount}</span>
          </div>
          <div className="p-3 bg-gold-50 dark:bg-gold-950/40 rounded-lg">
            <Clock className="w-5 h-5 text-gold-500" />
          </div>
        </div>

        {/* Card 3 */}
        <div className="card-glass bg-white dark:bg-stone-850 p-5 flex items-center justify-between border-stone-150">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold uppercase text-stone-500 tracking-wider">Confirmed Bookings</span>
            <span className="text-2xl font-bold text-emerald-600">{confirmedCount}</span>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
          </div>
        </div>

        {/* Card 4 */}
        <div className="card-glass bg-white dark:bg-stone-850 p-5 flex items-center justify-between border-stone-150">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold uppercase text-stone-500 tracking-wider">Confirmed Revenue</span>
            <span className="text-2xl font-bold text-stone-950 dark:text-white font-mono">
              ₹{estimatedRevenue.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="p-3 bg-stone-100 dark:bg-stone-800 rounded-lg">
            <DollarSign className="w-5 h-5 text-stone-600 dark:text-stone-300" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-stone-850 p-4 rounded-xl border border-stone-150 shadow-sm">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by client name or phone..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-stone-200 dark:border-stone-750 bg-transparent text-xs text-stone-800 dark:text-white focus:outline-none focus:border-gold-500"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
          <Filter className="w-4 h-4 text-stone-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-750 bg-white dark:bg-stone-850 text-xs text-stone-700 dark:text-stone-300 focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table grid */}
      <div className="bg-white dark:bg-stone-850 rounded-2xl border border-stone-150 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 dark:bg-stone-900 border-b border-stone-150 text-stone-700 dark:text-stone-300 text-[10px] font-bold uppercase tracking-wider">
                <th className="py-4 px-5">Client Detail</th>
                <th className="py-4 px-5">Event Details</th>
                <th className="py-4 px-5">Requested Venues</th>
                <th className="py-4 px-5">Est. Budget</th>
                <th className="py-4 px-5">Booking Status</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800 text-xs">
              {filteredInquiries.length > 0 ? (
                filteredInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/10 transition-colors">
                    {/* Client Info */}
                    <td className="py-4 px-5">
                      <div className="font-semibold text-stone-900 dark:text-white">{inquiry.name}</div>
                      <div className="text-stone-500 text-[11px] mt-0.5">{inquiry.phone}</div>
                      <div className="text-stone-400 text-[10px]">{inquiry.email}</div>
                    </td>
                    
                    {/* Event Info */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-1 text-stone-800 dark:text-stone-200">
                        <Calendar className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                        <span className="font-semibold">{inquiry.eventDate}</span>
                      </div>
                      <div className="text-stone-500 text-[11px] uppercase tracking-wide mt-1">
                        {inquiry.eventType} ({inquiry.guestCount} guests)
                      </div>
                    </td>

                    {/* Venues Requested */}
                    <td className="py-4 px-5">
                      <div className="flex flex-wrap gap-1">
                        {inquiry.venues.map((v, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-[9px] font-medium border border-emerald-600/10">
                            {v}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Total Budget */}
                    <td className="py-4 px-5 font-semibold text-stone-900 dark:text-white font-mono">
                      ₹{inquiry.totalEstimate.toLocaleString('en-IN')}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-4 px-5">
                      <select
                        value={inquiry.status}
                        onChange={(e) => onUpdateStatus(inquiry.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider focus:outline-none cursor-pointer border ${
                          inquiry.status === 'Pending' ? 'bg-gold-50 text-gold-600 border-gold-300' :
                          inquiry.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' :
                          inquiry.status === 'Completed' ? 'bg-stone-100 text-stone-600 border-stone-300' :
                          'bg-red-50 text-red-600 border-red-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 px-5 text-right flex justify-end gap-2 mt-2">
                      <button
                        onClick={() => setSelectedInquiry(inquiry)}
                        className="p-1.5 text-stone-500 hover:text-gold-500 rounded-md border border-stone-200 dark:border-stone-700 hover:border-gold-500 cursor-pointer"
                        title="View Full Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this inquiry?')) {
                            onDeleteInquiry(inquiry.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-500 rounded-md border border-stone-200 dark:border-stone-700 hover:border-red-500 cursor-pointer"
                        title="Delete Inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-stone-400">
                    No inquiries match your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card-glass bg-white dark:bg-stone-850 max-w-lg w-full p-6 md:p-8 animate-fade-in-up border border-stone-200">
            <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white border-b border-stone-100 dark:border-stone-800 pb-3 flex justify-between items-center">
              Inquiry Summary Card
              <button 
                onClick={() => setSelectedInquiry(null)}
                className="text-stone-400 hover:text-stone-600 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </h3>

            <div className="flex flex-col gap-4.5 mt-4 text-xs">
              <div>
                <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Client:</span>
                <p className="text-sm font-semibold text-stone-950 dark:text-white">{selectedInquiry.name}</p>
                <p className="text-stone-500 mt-0.5">Phone: {selectedInquiry.phone} | Email: {selectedInquiry.email}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Event Type & Date:</span>
                  <p className="font-semibold text-stone-900 dark:text-white capitalize">{selectedInquiry.eventType}</p>
                  <p className="text-stone-500 mt-0.5">{selectedInquiry.eventDate}</p>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Guest Count:</span>
                  <p className="font-semibold text-stone-900 dark:text-white">{selectedInquiry.guestCount} guests</p>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Requested Venues:</span>
                <p className="text-stone-800 dark:text-stone-200 leading-relaxed font-semibold">
                  {selectedInquiry.venues.join(', ')}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Catering:</span>
                  <p className="text-stone-800 dark:text-stone-200">{selectedInquiry.catering}</p>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Decoration:</span>
                  <p className="text-stone-800 dark:text-stone-200">{selectedInquiry.decoration}</p>
                </div>
              </div>

              {selectedInquiry.addons.length > 0 && (
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">Extra Add-ons:</span>
                  <p className="text-stone-800 dark:text-stone-200">{selectedInquiry.addons.join(', ')}</p>
                </div>
              )}

              <div className="bg-stone-50 dark:bg-stone-900 p-4 rounded-lg flex justify-between items-center border border-stone-150">
                <span className="font-bold text-stone-700 dark:text-stone-300">Budget Estimate:</span>
                <span className="text-xl font-bold font-mono text-gold-600 dark:text-gold-400">
                  ₹{selectedInquiry.totalEstimate.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
