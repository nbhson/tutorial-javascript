class DateRange {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  
  // Static factory — tạo instance từ string
  static fromISO(isoString) {
    const [start, end] = isoString.split("-");
    return new DateRange(new Date(start), new Date(end));
  }
  
  // Static factory — tạo từ milliseconds
  static fromMs(msStart, msEnd) {
    return new DateRange(new Date(msStart), new Date(msEnd));
  }
}

const range1 = DateRange.fromISO("2024-01-01-2024-12-31");
const range2 = DateRange.fromMs(0, 86400000);
