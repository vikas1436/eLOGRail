
// ==========================================
// COMMON STORAGE UTILITIES FOR ALL 20 MASTERS
// ==========================================

// READ RECORDS
export function readStorage(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) return fallback;

    const parsed = JSON.parse(saved);

    return parsed ?? fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
}

// WRITE RECORDS
export function writeStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error writing ${key}:`, error);
    return false;
  }
}

// REMOVE STORAGE
export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing ${key}:`, error);
    return false;
  }
}

// GENERATE AUTO ID
export function generateId(records = []) {
  if (!records.length) return 1;

  const maxId = records.reduce((max, item) => {
    return Math.max(max, Number(item.id) || 0);
  }, 0);

  return maxId + 1;
}

// NORMALIZE VALUE FOR UNIQUE MATCHING
function normalizeValue(value) {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }

  return value;
}

// FIND RECORD
export function findRecord(key, field, value) {
  const records = readStorage(key, []);

  return records.find(
    (item) =>
      normalizeValue(item[field]) === normalizeValue(value)
  ) || null;
}

// SAVE OR UPDATE RECORD
export function saveRecord(key, record, uniqueField = "id") {
  const records = readStorage(key, []);

  const existingIndex = records.findIndex((item) => {
    return (
      normalizeValue(item[uniqueField]) !== undefined &&
      normalizeValue(item[uniqueField]) ===
        normalizeValue(record[uniqueField])
    );
  });

  let updatedRecord = { ...record };

  if (existingIndex >= 0) {
    updatedRecord = {
      ...records[existingIndex],
      ...record,
      id: records[existingIndex].id,
    };

    records[existingIndex] = updatedRecord;
  } else {
    updatedRecord.id =
      record.id || generateId(records);

    records.push(updatedRecord);
  }

  writeStorage(key, records);

  return records;
}

// DELETE RECORD
export function deleteRecord(key, field, value) {
  const records = readStorage(key, []);

  const updatedRecords = records.filter(
    (item) =>
      normalizeValue(item[field]) !== normalizeValue(value)
  );

  writeStorage(key, updatedRecords);

  return updatedRecords;
}

// GET ALL RECORDS
export function getAllRecords(key) {
  return readStorage(key, []);
}

// CLEAR ALL RECORDS FOR A MASTER
export function clearRecords(key) {
  writeStorage(key, []);
}
