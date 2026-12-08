CREATE TABLE IF NOT EXISTS consultation_bookings (
  id TEXT PRIMARY KEY NOT NULL,
  plan_id TEXT NOT NULL,
  plan_name TEXT NOT NULL,
  date TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS consultation_bookings_date_idx
  ON consultation_bookings (date, time_slot);

CREATE UNIQUE INDEX IF NOT EXISTS consultation_bookings_active_slot_unique
  ON consultation_bookings (date, time_slot)
  WHERE status IN ('pending', 'confirmed');
