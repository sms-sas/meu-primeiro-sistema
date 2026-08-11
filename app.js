import React, { useState, useEffect, useMemo } from 'https://esm.sh/react';
import { createRoot } from 'https://esm.sh/react-dom/client';

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {}
  }, [key, state]);

  return [state, setState];
}

function ExpenseForm({ onAdd }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');

  function submit(e) {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!name || !date || Number.isNaN(value) || value <= 0) return;
    onAdd({ id: Date.now(), name, amount: value, date });
    setName('');
    setAmount('');
    setDate('');
  }

  return (
    React.createElement('form', { onSubmit: submit, className: 'bg-white p-4 rounded shadow mb-6' },
      React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-3' },
        React.createElement('input', { placeholder: 'Descrição', value: name, onChange: e => setName(e.target.value), className: 'p-2 border rounded' }),
        React.createElement('input', { placeholder: 'Valor (ex: 12.50)', value: amount, onChange: e => setAmount(e.target.value), className: 'p-2 border rounded' }),
        React.createElement('input', { type: 'date', value: date, onChange: e => setDate(e.target.value), className: 'p-2 border rounded' })
      ),
      React.createElement('div', { className: 'mt-3 text-right' },
        React.createElement('button', { type: 'submit', className: 'px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700' }, 'Adicionar')
      )
    )
  );
}

function BarChart({ items }) {
  // Agrupa por mês (YYYY-MM)
  const data = useMemo(() => {
    const map = new Map();
    for (const it of items) {
      const key = it.date.slice(0, 7);
      map.set(key, (map.get(key) || 0) + Number(it.amount));
    }
    const arr = Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    return arr;
  }, [items]);

  if (data.length === 0) return React.createElement('div', { className: 'p-4 bg-white rounded shadow' }, 'Nenhuma despesa adicionada.');

  const max = Math.max(...data.map(d => d[1]));

  return (
    React.createElement('div', { className: 'bg-white p-4 rounded shadow' },
      React.createElement('h3', { className: 'font-medium mb-3' }, 'Resumo por mês'),
      React.createElement('div', { className: 'flex items-end gap-4 h-48' },
        data.map(([month, total]) => {
          const height = max > 0 ? Math.round((total / max) * 100) : 0;
          return React.createElement('div', { key: month, className: 'flex-1 flex flex-col items-center' },
            React.createElement('div', { className: 'w-full bg-gray-200 rounded-t', style: { height: `${height}%` } },
              React.createElement('div', { className: 'h-full bg-blue-500 rounded-t flex items-end justify-center text-white text-sm p-1' }, total.toFixed(2))
            ),
            React.createElement('div', { className: 'mt-2 text-xs' }, month)
          );
        })
      )
    )
  );
}

function ExpenseList({ items, onRemove }) {
  return (
    React.createElement('div', { className: 'bg-white p-4 rounded shadow mt-4' },
      React.createElement('h3', { className: 'font-medium mb-3' }, 'Despesas recentes'),
      items.length === 0 ? React.createElement('div', null, 'Nenhuma despesa') :
      React.createElement('ul', { className: 'space-y-2' },
        items.slice().reverse().map(it => (
          React.createElement('li', { key: it.id, className: 'flex justify-between items-center p-2 border rounded' },
            React.createElement('div', null, React.createElement('div', { className: 'font-medium' }, it.name), React.createElement('div', { className: 'text-xs text-gray-500' }, it.date)),
            React.createElement('div', { className: 'flex items-center gap-3' },
              React.createElement('div', { className: 'font-semibold' }, it.amount.toFixed(2)),
              React.createElement('button', { onClick: () => onRemove(it.id), className: 'text-red-600 hover:underline text-sm' }, 'Remover')
            )
          )
        ))
      )
    )
  );
}

function App() {
  const [items, setItems] = useLocalStorage('expenses', []);

  function add(item) {
    setItems(prev => [...prev, item]);
  }

  function remove(id) {
    setItems(prev => prev.filter(p => p.id !== id));
  }

  const recent = items.slice(-10);

  return (
    React.createElement('div', null,
      React.createElement('h1', { className: 'text-2xl font-bold mb-4' }, 'Controle de Gastos'),
      React.createElement(ExpenseForm, { onAdd: add }),
      React.createElement(BarChart, { items }),
      React.createElement(ExpenseList, { items: recent, onRemove: remove })
    )
  );
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(React.createElement(App));
