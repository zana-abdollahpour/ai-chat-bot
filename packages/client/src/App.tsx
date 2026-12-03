import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';

export default function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    (async function fetchData() {
      const raw = await fetch('/api/hello');
      const res = await raw.json();
      setMessage(res.message);
    })();
  }, []);

  return (
    <div className="p-4">
      <p className="text-3xl font-bold">{message}</p>
      <Button>Click me</Button>
    </div>
  );
}
