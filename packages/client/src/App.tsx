import { useEffect, useState } from "react";

export default function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    (async function fetchData() {
      const raw = await fetch("/api/hello");
      const res = await raw.json();
      setMessage(res.message);
    })();
  }, []);

  return <div>{message}</div>;
}
