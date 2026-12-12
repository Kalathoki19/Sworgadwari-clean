import React from 'react';
import styled from 'styled-components';

const AdminContainer = styled.div`
  padding: 100px 5% 80px;
  min-height: 100vh;
  background: #f5f0e8;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  color: #b8860b;
  font-size: 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    font-size: 2rem;
    color: #b8860b;
    margin-bottom: 0.5rem;
  }

  p {
    color: #666;
    font-size: 0.9rem;
  }
`;

// const BookingsTable = styled.div`
//   background: white;
//   border-radius: 15px;
//   overflow-x: auto;
//   box-shadow: 0 5px 15px rgba(0,0,0,0.1);
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   min-width: 800px;
  
//   th {
//     background: #b8860b;
//     color: white;
//     padding: 1rem;
//     text-align: left;
//   }
  
//   td {
//     padding: 1rem;
//     border-bottom: 1px solid #eee;
//   }
  
//   tr:hover {
//     background: #f5f5f5;
//   }
// `;

// const StatusBadge = styled.span`
//   padding: 0.3rem 0.8rem;
//   border-radius: 20px;
//   font-size: 0.8rem;
//   font-weight: 600;
  
//   &.pending {
//     background: #ff9800;
//     color: white;
//   }
  
//   &.confirmed {
//     background: #4caf50;
//     color: white;
//   }
  
//   &.cancelled {
//     background: #f44336;
//     color: white;
//   }
// `;

// const ActionButtons = styled.div`
//   display: flex;
//   gap: 0.5rem;
  
//   button {
//     padding: 0.3rem 0.6rem;
//     border: none;
//     border-radius: 5px;
//     cursor: pointer;
//     transition: 0.3s;
//     display: flex;
//     align-items: center;
//     gap: 0.3rem;
    
//     &:hover {
//       transform: scale(1.05);
//     }
//   }
  
//   .confirm {
//     background: #4caf50;
//     color: white;
//   }
  
//   .cancel {
//     background: #ff9800;
//     color: white;
//   }
  
//   .delete {
//     background: #f44336;
//     color: white;
//   }
  
//   .view {
//     background: #2196f3;
//     color: white;
//   }
// `;

// const Modal = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background: rgba(0,0,0,0.5);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 2000;
// `;

// const ModalContent = styled.div`
//   background: white;
//   padding: 2rem;
//   border-radius: 15px;
//   max-width: 500px;
//   width: 90%;
//   max-height: 80vh;
//   overflow-y: auto;
  
//   h2 {
//     color: #b8860b;
//     margin-bottom: 1rem;
//   }
  
//   .detail-row {
//     margin: 0.5rem 0;
//     padding: 0.5rem;
//     border-bottom: 1px solid #eee;
    
//     strong {
//       color: #333;
//       width: 120px;
//       display: inline-block;
//     }
//   }
// `;

// function Admin() {
//   const [bookings, setBookings] = useState([]);
//   const [filteredBookings, setFilteredBookings] = useState([]);
//   const [filter, setFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0 });
//   const [selectedBooking, setSelectedBooking] = useState(null);

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const fetchBookings = async () => {
//     try {
//       const response = await axios.get('http://localhost:5001/api/bookings');
//       if (response.data.success) {
//         setBookings(response.data.data);
//         applyFilters(response.data.data, filter, searchTerm);
//         calculateStats(response.data.data);
//       }
//     } catch (error) {
//       toast.error('Error fetching bookings');
//     }
//   };

//   const calculateStats = (data) => {
//     const total = data.length;
//     const pending = data.filter(b => b.status === 'pending').length;
//     const confirmed = data.filter(b => b.status === 'confirmed').length;
//     setStats({ total, pending, confirmed });
//   };

//   const applyFilters = (data, statusFilter, search) => {
//     let filtered = [...data];
    
//     if (statusFilter !== 'all') {
//       filtered = filtered.filter(b => b.status === statusFilter);
//     }
    
//     if (search) {
//       filtered = filtered.filter(b => 
//         b.name.toLowerCase().includes(search.toLowerCase()) ||
//         b.email.toLowerCase().includes(search.toLowerCase()) ||
//         b.phone.includes(search)
//       );
//     }
    
//     setFilteredBookings(filtered);
//   };

//   const handleFilter = (status) => {
//     setFilter(status);
//     applyFilters(bookings, status, searchTerm);
//   };

//   const handleSearch = (e) => {
//     const term = e.target.value;
//     setSearchTerm(term);
//     applyFilters(bookings, filter, term);
//   };

//   const updateBookingStatus = async (id, status) => {
//     try {
//       const response = await axios.put(`http://localhost:5001/api/bookings/${id}`, { status });
//       if (response.data.success) {
//         toast.success(`Booking ${status}!`);
//         fetchBookings();
//       }
//     } catch (error) {
//       toast.error('Update failed');
//     }
//   };

//   const deleteBooking = async (id) => {
//     if (window.confirm('Are you sure you want to delete this booking?')) {
//       try {
//         const response = await axios.delete(`http://localhost:5001/api/bookings/${id}`);
//         if (response.data.success) {
//           toast.success('Booking deleted!');
//           fetchBookings();
//         }
//       } catch (error) {
//         toast.error('Delete failed');
//       }
//     }
//   };

//   const isToday = (date) => {
//     const bookingDate = new Date(date);
//     const today = new Date();
//     return bookingDate.toDateString() === today.toDateString();
//   };

//   return (
//     <AdminContainer>
//       <Toaster position="top-right" />
//       <Container>
//         <Header>
//           <Title>📋 Admin Dashboard - Manage Bookings</Title>
//           <button 
//             onClick={fetchBookings}
//             style={{
//               background: '#b8860b',
//               color: 'white',
//               border: 'none',
//               padding: '0.5rem 1rem',
//               borderRadius: '5px',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '0.5rem'
//             }}
//           >
//             <RefreshCw size={18} /> Refresh
//           </button>
//         </Header>

//         <StatsGrid>
//           <StatCard>
//             <h3>{stats.total}</h3>
//             <p>📊 Total Bookings</p>
//           </StatCard>
//           <StatCard>
//             <h3>{stats.pending}</h3>
//             <p>⏳ Pending</p>
//           </StatCard>
//           <StatCard>
//             <h3>{stats.confirmed}</h3>
//             <p>✅ Confirmed</p>
//           </StatCard>
//           <StatCard>
//             <h3>{bookings.reduce((sum, b) => sum + b.numberOfPeople, 0)}</h3>
//             <p>👥 Total Visitors</p>
//           </StatCard>
//         </StatsGrid>

//         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
//           <FilterButtons>
//             <FilterBtn active={filter === 'all'} onClick={() => handleFilter('all')}>All</FilterBtn>
//             <FilterBtn active={filter === 'pending'} onClick={() => handleFilter('pending')}>Pending</FilterBtn>
//             <FilterBtn active={filter === 'confirmed'} onClick={() => handleFilter('confirmed')}>Confirmed</FilterBtn>
//             <FilterBtn active={filter === 'cancelled'} onClick={() => handleFilter('cancelled')}>Cancelled</FilterBtn>
//           </FilterButtons>
          
//           <SearchBar>
//             <Search size={18} color="#666" />
//             <input
//               type="text"
//               placeholder="Search by name, email or phone..."
//               value={searchTerm}
//               onChange={handleSearch}
//             />
//           </SearchBar>
//         </div>

//         <BookingsTable>
//           <Table>
//             <thead>
//               <tr>
//                 <th>S.No</th>
//                 <th>Name</th>
//                 <th>Phone</th>
//                 <th>Date</th>
//                 <th>Pooja</th>
//                 <th>Amount</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredBookings.map((booking, index) => (
//                 <tr key={booking._id} style={{ background: isToday(booking.date) ? '#fff3e0' : 'white' }}>
//                   <td>{index + 1}</td>
//                   <td>
//                     <strong>{booking.name}</strong><br />
//                     <small style={{ color: '#666' }}>{booking.email}</small>
//                   </td>
//                   <td>{booking.phone}</td>
//                   <td>
//                     {booking.date}<br />
//                     <small>{booking.time}</small>
//                   </td>
//                   <td>{booking.poojaType?.toUpperCase() || 'Regular'}</td>
//                   <td>NPR {booking.totalAmount}</td>
//                   <td>
//                     <StatusBadge className={booking.status}>
//                       {booking.status}
//                     </StatusBadge>
//                   </td>
//                   <td>
//                     <ActionButtons>
//                       {booking.status === 'pending' && (
//                         <>
//                           <button
//                             className="confirm"
//                             onClick={() => updateBookingStatus(booking._id, 'confirmed')}
//                             title="Confirm Booking"
//                           >
//                             <CheckCircle size={16} /> Confirm
//                           </button>
//                           <button
//                             className="cancel"
//                             onClick={() => updateBookingStatus(booking._id, 'cancelled')}
//                             title="Cancel Booking"
//                           >
//                             <XCircle size={16} /> Cancel
//                           </button>
//                         </>
//                       )}
//                       <button
//                         className="view"
//                         onClick={() => setSelectedBooking(booking)}
//                         title="View Details"
//                       >
//                         <Eye size={16} /> View
//                       </button>
//                       <button
//                         className="delete"
//                         onClick={() => deleteBooking(booking._id)}
//                         title="Delete Booking"
//                       >
//                         <Trash2 size={16} /> Delete
//                       </button>
//                     </ActionButtons>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </BookingsTable>

//         {filteredBookings.length === 0 && (
//           <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '15px', marginTop: '1rem' }}>
//             <p>No bookings found</p>
//           </div>
//         )}
//       </Container>

//       {/* View Details Modal */}
//       {selectedBooking && (
//         <Modal onClick={() => setSelectedBooking(null)}>
//           <ModalContent onClick={(e) => e.stopPropagation()}>
//             <h2>📋 Booking Details</h2>
//             <div className="detail-row">
//               <strong>Name:</strong> {selectedBooking.name}
//             </div>
//             <div className="detail-row">
//               <strong>Email:</strong> {selectedBooking.email}
//             </div>
//             <div className="detail-row">
//               <strong>Phone:</strong> {selectedBooking.phone}
//             </div>
//             <div className="detail-row">
//               <strong>Date:</strong> {selectedBooking.date}
//             </div>
//             <div className="detail-row">
//               <strong>Time:</strong> {selectedBooking.time}
//             </div>
//             <div className="detail-row">
//               <strong>People:</strong> {selectedBooking.numberOfPeople}
//             </div>
//             <div className="detail-row">
//               <strong>Pooja Type:</strong> {selectedBooking.poojaType?.toUpperCase() || 'Regular'}
//             </div>
//             <div className="detail-row">
//               <strong>Accommodation:</strong> {selectedBooking.accommodation === 'yes' ? 'Required' : 'Not Required'}
//             </div>
//             <div className="detail-row">
//               <strong>Total Amount:</strong> NPR {selectedBooking.totalAmount}
//             </div>
//             <div className="detail-row">
//               <strong>Special Request:</strong> {selectedBooking.specialRequests || 'None'}
//             </div>
//             <div className="detail-row">
//               <strong>Status:</strong> {selectedBooking.status}
//             </div>
//             <div className="detail-row">
//               <strong>Booked On:</strong> {new Date(selectedBooking.createdAt).toLocaleString()}
//             </div>
            
//             <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
//               {selectedBooking.status === 'pending' && (
//                 <>
//                   <button
//                     onClick={() => {
//                       updateBookingStatus(selectedBooking._id, 'confirmed');
//                       setSelectedBooking(null);
//                     }}
//                     style={{ background: '#4caf50', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer' }}
//                   >
//                     ✅ Confirm Booking
//                   </button>
//                   <button
//                     onClick={() => {
//                       updateBookingStatus(selectedBooking._id, 'cancelled');
//                       setSelectedBooking(null);
//                     }}
//                     style={{ background: '#ff9800', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer' }}
//                   >
//                     ❌ Cancel Booking
//                   </button>
//                 </>
//               )}
//               <button
//                 onClick={() => setSelectedBooking(null)}
//                 style={{ background: '#666', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer' }}
//               >
//                 Close
//               </button>
//             </div>
//           </ModalContent>
//         </Modal>
//       )}
//     </AdminContainer>
//   );
// }

function Admin() {
  return (
    <AdminContainer>
      <Container>
        <Header>
          <Title>📊 Admin Dashboard</Title>
        </Header>
        <StatsGrid>
          <StatCard>
            <h3>Total Bookings</h3>
            <p>Coming Soon</p>
          </StatCard>
          <StatCard>
            <h3>Pending</h3>
            <p>Coming Soon</p>
          </StatCard>
          <StatCard>
            <h3>Confirmed</h3>
            <p>Coming Soon</p>
          </StatCard>
        </StatsGrid>
      </Container>
    </AdminContainer>
  );
}

export default Admin;
