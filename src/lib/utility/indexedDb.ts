import type Page from '#lib/types/page.ts'

async function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('notes', 1);

    request.onupgradeneeded = () => {
        const db = request.result;
        // create the store on first open, keyed by the 'pageId' field
        const store = db.createObjectStore('notes', { keyPath: 'pageId' });
    };

    request.onerror = () => {
        console.error('Could not open the database', request.error);
        reject(request.error);
    };

    request.onsuccess = () => {
      resolve(request.result); // this is the db
    }
  });
}

export async function writeDocument(page: Page) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('notes', 'readwrite');
    const store = transaction.objectStore('notes'); // open our notes store

    const putRequest = store.put(page);

    putRequest.onerror = () => { reject(putRequest.error) }
    putRequest.onsuccess = () => { resolve(putRequest.result) }
    });
}

export async function readDocument(pageId: string) {
  const db = await openDb();
  return new Promise((resolve, reject) => {

    const transaction = db.transaction('notes', 'readonly');
    const store = transaction.objectStore('notes'); // open our notes store

    const getRequest = store.get(pageId);

    getRequest.onerror = () => { reject(getRequest.error) }
    getRequest.onsuccess = () => { resolve(getRequest.result) }
  });
}
