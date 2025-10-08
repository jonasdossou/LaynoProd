
import { useState, useCallback, useEffect } from 'react';

export default function useFedaPay({ transaction, currency, customer, formatAmount }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [transactionData, setTransactionData] = useState(null);

  const handlePayment = useCallback(async () => {
    setLoading(true);
    try {
      // Logique de paiement avec FedaPay (simulée pour l'instant)
      const amount = formatAmount ? formatAmount(transaction.amount) : transaction.amount;
      const response = await simulateFedaPayPayment({ ...transaction, amount, customer });
      setTransactionData(response);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [transaction, customer, formatAmount]);

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setSuccess(false);
    setTransactionData(null);
  }, []);

  return { handlePayment, loading, error, success, transactionData, setTransactionData, setSuccess, reset };
}

async function simulateFedaPayPayment(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 'txn_123', ...data }), 1000);
  });
}