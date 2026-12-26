function writeDocument(pageId, writingContent, drawingContent) {
  const request = indexedDB.open('notes', 0);

  request.onupgradeneeded = (event) => {
      const db = event.target.result;
      // create the store on first open, keyed by the 'id' field
      const store = db.createObjectStore('todos', { keyPath: 'id' });
      // add a secondary index so we can query by priority later
      store.createIndex('priority', 'priority', { unique: false });
  };

  let db;
  request.onsuccess = (event) => {
      db = event.target.result; // the database is ready to use here
  };

  request.onerror = (event) => {
      console.error('Could not open the database', event.target.error);
  };

}
