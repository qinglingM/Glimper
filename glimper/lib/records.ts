import { readStorage, writeStorage } from "./storage";
import type { TapeRecord } from "./types";

const RECORD_KEY = "glimper.records";

type RecordMap = Record<string, TapeRecord>;

export const readRecords = (): RecordMap => {
  return readStorage<RecordMap>(RECORD_KEY, {});
};

export const writeRecord = (record: TapeRecord) => {
  const records = readRecords();
  if (records[record.tapeId]) {
    return;
  }
  records[record.tapeId] = record;
  writeStorage(RECORD_KEY, records);
};

export const getRecord = (tapeId: string) => {
  const records = readRecords();
  return records[tapeId];
};
