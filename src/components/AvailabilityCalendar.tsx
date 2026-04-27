import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useBookings } from '@/contexts/BookingContext';

interface AvailabilityCalendarProps {
  homestayId: string;
  selectedCheckIn: string | null;
  selectedCheckOut: string | null;
  onSelectCheckIn: (date: string) => void;
  onSelectCheckOut: (date: string) => void;
  className?: string;
}

export function AvailabilityCalendar({
  homestayId,
  selectedCheckIn,
  selectedCheckOut,
  onSelectCheckIn,
  onSelectCheckOut,
  className,
}: AvailabilityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { getBookedDates, isDateBooked } = useBookings();

  const bookedDates = useMemo(() => getBookedDates(homestayId), [homestayId, getBookedDates]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: (Date | null)[] = [];

    // Add empty slots for days before the first day of month
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const formatDateString = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const isDateDisabled = (date: Date) => {
    const dateStr = formatDateString(date);
    return date < today || bookedDates.includes(dateStr);
  };

  const isDateInRange = (date: Date) => {
    if (!selectedCheckIn || !selectedCheckOut) return false;
    const dateTime = date.getTime();
    const checkInTime = new Date(selectedCheckIn).getTime();
    const checkOutTime = new Date(selectedCheckOut).getTime();
    return dateTime > checkInTime && dateTime < checkOutTime;
  };

  const isCheckIn = (date: Date) => {
    return selectedCheckIn === formatDateString(date);
  };

  const isCheckOut = (date: Date) => {
    return selectedCheckOut === formatDateString(date);
  };

  const handleDateClick = (date: Date) => {
    const dateStr = formatDateString(date);
    
    if (isDateDisabled(date)) return;

    // If no check-in or both dates selected, set check-in
    if (!selectedCheckIn || (selectedCheckIn && selectedCheckOut)) {
      onSelectCheckIn(dateStr);
      onSelectCheckOut('');
    } 
    // If check-in set but no check-out
    else if (!selectedCheckOut) {
      // If selected date is before check-in, reset and set new check-in
      if (new Date(dateStr) <= new Date(selectedCheckIn)) {
        onSelectCheckIn(dateStr);
        onSelectCheckOut('');
      } else {
        // Check if any booked dates are in the range
        const checkIn = new Date(selectedCheckIn);
        const checkOut = new Date(dateStr);
        let hasBookedInRange = false;

        for (let d = new Date(checkIn); d < checkOut; d.setDate(d.getDate() + 1)) {
          const dStr = formatDateString(d);
          if (bookedDates.includes(dStr)) {
            hasBookedInRange = true;
            break;
          }
        }

        if (hasBookedInRange) {
          onSelectCheckIn(dateStr);
          onSelectCheckOut('');
        } else {
          onSelectCheckOut(dateStr);
        }
      }
    }
  };

  const monthYear = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const canGoPrev = () => {
    const prevMonthDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    return prevMonthDate >= new Date(today.getFullYear(), today.getMonth(), 1);
  };

  return (
    <div className={cn('bg-white rounded-xl border p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">Select Dates</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={prevMonth}
            disabled={!canGoPrev()}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[140px] text-center">{monthYear}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextMonth}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Week days header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const disabled = isDateDisabled(day);
          const inRange = isDateInRange(day);
          const isStart = isCheckIn(day);
          const isEnd = isCheckOut(day);
          const booked = bookedDates.includes(formatDateString(day));

          return (
            <button
              key={day.toISOString()}
              onClick={() => handleDateClick(day)}
              disabled={disabled}
              className={cn(
                'aspect-square flex items-center justify-center text-sm rounded-lg calendar-day relative',
                disabled && 'disabled cursor-not-allowed',
                booked && 'booked',
                isStart && 'selected rounded-r-none',
                isEnd && 'selected rounded-l-none',
                !isStart && !isEnd && inRange && 'in-range',
                !disabled && !booked && !isStart && !isEnd && !inRange && 'hover:bg-accent/50'
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-primary" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-accent/30" />
          <span>Range</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-muted line-through" />
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
}
