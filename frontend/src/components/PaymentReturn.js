import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';
import API_BASE_URL from '../api';

const ReturnSection = styled.main`
  min-height: 55vh;
  padding: 5rem 1rem;
  display: grid;
  place-items: center;
  background: #fff8f0;
`;

const ReturnCard = styled.div`
  width: min(100%, 520px);
  padding: 2rem;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;

  h1 { color: #b8860b; }
  p { color: #555; line-height: 1.6; }
  a, button {
    display: inline-block;
    margin: 0.5rem;
    padding: 0.75rem 1.25rem;
    border: 0;
    border-radius: 8px;
    background: #b8860b;
    color: #fff;
    font: inherit;
    text-decoration: none;
    cursor: pointer;
  }
  button:disabled { opacity: 0.6; cursor: wait; }
`;

function PaymentReturn() {
  const [searchParams] = useSearchParams();
  const [state, setState] = useState({ loading: true, success: false, message: 'Verifying your payment with Khalti...' });
  const [retrying, setRetrying] = useState(false);
  const type = searchParams.get('type');
  const pidx = searchParams.get('pidx');
  const bookingId = searchParams.get('bookingId');

  useEffect(() => {
    let active = true;

    if (!pidx || !['visit', 'prasad'].includes(type)) {
      setState({
        loading: false,
        success: false,
        message: 'Payment was not completed. Your booking is still pending.'
      });
      return () => { active = false; };
    }

    axios.post(`${API_BASE_URL}/api/payments/verify`, { type, pidx })
      .then(({ data }) => {
        if (active) {
          setState({
            loading: false,
            success: data.success,
            message: data.message
          });
          if (data.success && type === 'prasad') {
            localStorage.removeItem('prasadCart');
            localStorage.removeItem('prasadPendingBookingId');
          }
        }
      })
      .catch((error) => {
        if (active) {
          setState({
            loading: false,
            success: false,
            message: error.response?.data?.message || 'Payment verification failed. Please retry or contact the temple.'
          });
        }
      });

    return () => { active = false; };
  }, [pidx, type]);

  const retryPayment = async () => {
    if (!bookingId || !['visit', 'prasad'].includes(type)) return;
    setRetrying(true);
    try {
      const { data } = await axios.post(`${API_BASE_URL}/api/payments/initiate`, { type, bookingId });
      if (!data.success || !data.paymentUrl) throw new Error('Checkout URL was not returned.');
      window.location.assign(data.paymentUrl);
    } catch (error) {
      setState((current) => ({
        ...current,
        message: error.response?.data?.message || error.message || 'Could not restart checkout.'
      }));
      setRetrying(false);
    }
  };

  return (
    <ReturnSection>
      <ReturnCard aria-live="polite">
        <h1>{state.loading ? 'Checking payment' : state.success ? 'Payment successful' : 'Payment pending'}</h1>
        <p>{state.message}</p>
        {!state.loading && !state.success && bookingId && (
          <button type="button" onClick={retryPayment} disabled={retrying}>
            {retrying ? 'Connecting...' : 'Retry Khalti Payment'}
          </button>
        )}
        {!state.loading && <Link to="/">Return to temple website</Link>}
      </ReturnCard>
    </ReturnSection>
  );
}

export default PaymentReturn;
