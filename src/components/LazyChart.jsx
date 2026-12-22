import React, { useEffect, useRef, useState } from 'react';
import ChartWidget from './ChartWidget';

// Chỉ vẽ biểu đồ khi gần vùng nhìn thấy và gỡ khi cuộn qua, để danh sách hàng trăm mã không làm tràn bộ nhớ.
export default function LazyChart({ height = 280, ...props }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => setVisible(entries[entries.length - 1].isIntersecting),
            { rootMargin: '400px 0px' }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} style={{ height }}>
            {visible && <ChartWidget height={height} {...props} />}
        </div>
    );
}
