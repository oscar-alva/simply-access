import { useEffect, useState } from 'react';

export default function App() {
    const [message, setMessage] = useState<string>('loading...');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        (async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_BASE}/`, {
                    signal: controller.signal,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const text = await res.text();
                setMessage(text);
            } catch (e: any) {
                if (e.name != 'AbortError') setError(e.message ?? 'Request Failed');
            }
        })();

        return () => controller.abort();
    }, []);

    return (
        <div style={{ padding: 24 }}>
            <h1>Simply Access</h1>
            <p>
                <strong>Backend says:</strong> {error ? `❌ ${error}` : message}
            </p>
        </div>
    );
}
