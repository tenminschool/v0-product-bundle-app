"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  onDateStringChange?: (dateString: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function DatePicker({
  date,
  onDateChange,
  onDateStringChange,
  placeholder = "Pick a date",
  disabled = false,
  className,
}: DatePickerProps) {
  // Handle input date to avoid timezone issues
  const displayDate = date
    ? new Date(date.getFullYear(), date.getMonth(), date.getDate())
    : undefined;

  const handleDateChange = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      // Format date as YYYY-MM-DD to avoid timezone issues
      const formattedDate = `${selectedDate.getFullYear()}-${String(
        selectedDate.getMonth() + 1
      ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;

      // Create a new date object with the formatted string to ensure consistency
      const newDate = new Date(formattedDate + "T00:00:00");

      if (onDateChange) {
        onDateChange(newDate);
      }
      if (onDateStringChange) {
        onDateStringChange(formattedDate);
      }
    } else {
      if (onDateChange) {
        onDateChange(undefined);
      }
      if (onDateStringChange) {
        onDateStringChange("");
      }
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between text-left font-normal",
            !date && "text-muted-foreground",
            className
          )}
          disabled={disabled}
        >
          <span>{displayDate ? format(displayDate, "PPP") : placeholder}</span>
          <CalendarIcon className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={displayDate}
          onSelect={handleDateChange}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

interface DateRangePickerProps {
  dateRange?: DateRange;
  onDateRangeChange?: (range: DateRange | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function DateRangePicker({
  dateRange,
  onDateRangeChange,
  placeholder = "Pick a date range",
  disabled = false,
  className,
}: DateRangePickerProps) {
  // Handle input date range to avoid timezone issues
  const displayDateRange = dateRange
    ? {
        from: dateRange.from
          ? new Date(
              dateRange.from.getFullYear(),
              dateRange.from.getMonth(),
              dateRange.from.getDate()
            )
          : undefined,
        to: dateRange.to
          ? new Date(
              dateRange.to.getFullYear(),
              dateRange.to.getMonth(),
              dateRange.to.getDate()
            )
          : undefined,
      }
    : undefined;

  const handleDateRangeChange = (selectedRange: DateRange | undefined) => {
    if (selectedRange && onDateRangeChange) {
      const formatDate = (date: Date) => {
        const formattedDate = `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
        return new Date(formattedDate + "T00:00:00");
      };

      const newRange: DateRange = {
        from: selectedRange.from ? formatDate(selectedRange.from) : undefined,
        to: selectedRange.to ? formatDate(selectedRange.to) : undefined,
      };

      onDateRangeChange(newRange);
    } else if (onDateRangeChange) {
      onDateRangeChange(undefined);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between text-left font-normal",
            !dateRange?.from && "text-muted-foreground",
            className
          )}
          disabled={disabled}
        >
          <span>
            {displayDateRange?.from ? (
              displayDateRange.to ? (
                <>
                  {format(displayDateRange.from, "LLL dd, y")} -{" "}
                  {format(displayDateRange.to, "LLL dd, y")}
                </>
              ) : (
                format(displayDateRange.from, "LLL dd, y")
              )
            ) : (
              placeholder
            )}
          </span>
          <CalendarIcon className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={displayDateRange}
          onSelect={handleDateRangeChange}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
