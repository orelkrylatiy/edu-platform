// Each account has its own transactional snapshot and persistent outbox.
const DB_NAME = "learning-workspace-sync";
const STORE = "accounts";
export const emptySnapshot = () => ({ rows: {}, pending: {}, conflicts: {}, lastSync: null, initialized: false });

export function openAccountStorage(account) {
  let db;
  const opened = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => { db = request.result; db.onversionchange = () => db.close(); resolve(db); };
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("IndexedDB upgrade blocked"));
  });
  async function update(change) {
    const database = await opened;
    return new Promise((resolve, reject) => {
      const tx = database.transaction(STORE, "readwrite");
      const store = tx.objectStore(STORE);
      const request = store.get(account);
      let snapshot;
      request.onsuccess = () => {
        try {
          snapshot = request.result || emptySnapshot();
          change(snapshot);
          store.put(snapshot, account);
        } catch (error) {
          tx.abort();
          reject(error);
        }
      };
      tx.oncomplete = () => resolve(snapshot);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    });
  }
  async function read() {
    const database = await opened;
    return new Promise((resolve, reject) => {
      const tx = database.transaction(STORE, "readonly");
      const request = tx.objectStore(STORE).get(account);
      request.onsuccess = () => resolve(request.result || emptySnapshot());
      request.onerror = () => reject(request.error);
    });
  }
  return { read, update, close: () => { void opened.then(() => db.close(), () => {}); } };
}
