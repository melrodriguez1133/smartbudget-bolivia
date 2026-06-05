export class DateUtils {
  static format(
    date: string | Date
  ): string {
    return new Date(
      date
    ).toLocaleDateString(
      'es-BO',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }
    );
  }

  static formatShort(
    date: string | Date
  ): string {
    return new Date(
      date
    ).toLocaleDateString(
      'es-BO'
    );
  }

  static getCurrentDate(): string {
    return new Date()
      .toISOString()
      .split('T')[0];
  }

  static isOverdue(
    date: string
  ): boolean {
    return (
      new Date(date) <
      new Date()
    );
  }

  static daysUntil(
    date: string
  ): number {
    const today =
      new Date();

    const target =
      new Date(date);

    const diff =
      target.getTime() -
      today.getTime();

    return Math.ceil(
      diff /
        (1000 *
          60 *
          60 *
          24)
    );
  }

  static isThisMonth(
    date: string
  ): boolean {
    const current =
      new Date();

    const target =
      new Date(date);

    return (
      current.getMonth() ===
        target.getMonth() &&
      current.getFullYear() ===
        target.getFullYear()
    );
  }

  static monthName(
    date: string
  ): string {
    return new Date(
      date
    ).toLocaleDateString(
      'es-BO',
      {
        month: 'long',
      }
    );
  }
}