// Cache dữ liệu cổ phiếu bằng IndexedDB: toàn bộ mã vượt hạn mức ~5MB của localStorage.
const DB_NAME = 'ichimoku';
const STORE = 'cache';
const KEY = 'stocks';

function openDb() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function run(mode, action) {
    const db = await openDb();
    try {
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE, mode);
            const req = action(tx.objectStore(STORE));
            tx.oncomplete = () => resolve(req.result);
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
    } finally {
        db.close();
    }
}

/** Trả về dữ liệu đã cache nếu chưa quá maxAgeMs, ngược lại trả về null. */
export async function readStockCache(maxAgeMs) {
    try {
        const entry = await run('readonly', store => store.get(KEY));
        return entry && Date.now() - entry.time < maxAgeMs ? entry.data : null;
    } catch (e) {
        console.warn("Couldn't read cached data.", e);
        return null;
    }
}

export async function writeStockCache(data) {
    // Không cache kết quả rỗng (API lỗi hoặc bị chặn), để lần mở sau còn thử lại
    if (Object.keys(data).length === 0) return;
    try {
        await run('readwrite', store => store.put({ time: Date.now(), data }, KEY));
    } catch (e) {
        console.warn("Couldn't cache data.", e);
    }
}
