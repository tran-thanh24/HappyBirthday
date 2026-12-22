import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { eventConfig } from '../config/event.config';
import type { RsvpEntry, WishEntry } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

const WISHES_KEY = 'four_of_us_wishes_v1';
const MY_WISH_IDS_KEY = 'four_of_us_my_wish_ids_v1';
const RSVPS_KEY = 'four_of_us_rsvps_v1';

function getMyWishIds(): string[] {
  try {
    return JSON.parse(localStorage.getItem(MY_WISH_IDS_KEY) || '[]');
  } catch {
    return [];
  }
}

function addMyWishId(id: string): void {
  try {
    const ids = Array.from(new Set([...getMyWishIds(), id]));
    localStorage.setItem(MY_WISH_IDS_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

export async function fetchWishes(): Promise<{
  data: WishEntry[];
  source: 'supabase' | 'local';
  error?: string;
}> {
  const myIds = new Set(getMyWishIds());

  if (supabase) {
    const { data, error } = await supabase
      .from('wishes')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      return {
        data: (data as WishEntry[]).map((w) => ({
          ...w,
          is_mine: myIds.has(w.id),
        })),
        source: 'supabase',
      };
    }
    return {
      data: eventConfig.initialWishes,
      source: 'supabase',
      error: error?.message || 'Không thể tải danh sách lời chúc từ máy chủ.',
    };
  }

  try {
    const raw = localStorage.getItem(WISHES_KEY);
    const localList: WishEntry[] = raw
      ? JSON.parse(raw)
      : eventConfig.initialWishes;
    return {
      data: localList.map((w) => ({ ...w, is_mine: myIds.has(w.id) })),
      source: 'local',
    };
  } catch {
    return { data: eventConfig.initialWishes, source: 'local' };
  }
}

export async function createWish(input: {
  sender_name: string;
  recipient_id: string;
  recipient_label: string;
  message: string;
}): Promise<{
  data?: WishEntry;
  source: 'supabase' | 'local';
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from('wishes')
      .insert([
        {
          sender_name: input.sender_name,
          recipient_id: input.recipient_id,
          recipient_label: input.recipient_label,
          message: input.message,
        },
      ])
      .select()
      .single();

    if (error || !data) {
      return {
        source: 'supabase',
        error:
          error?.message || 'Gửi lời chúc thất bại. Vui lòng thử lại sau.',
      };
    }

    const saved = data as WishEntry;
    addMyWishId(saved.id);
    return { data: { ...saved, is_mine: true }, source: 'supabase' };
  }

  const entry: WishEntry = {
    id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender_name: input.sender_name,
    recipient_id: input.recipient_id,
    recipient_label: input.recipient_label,
    message: input.message,
    created_at: new Date().toISOString(),
    is_mine: true,
  };

  try {
    const raw = localStorage.getItem(WISHES_KEY);
    const current: WishEntry[] = raw
      ? JSON.parse(raw)
      : eventConfig.initialWishes;
    const updated = [entry, ...current];
    localStorage.setItem(WISHES_KEY, JSON.stringify(updated));
    addMyWishId(entry.id);
  } catch {
    return {
      source: 'local',
      error: 'Trình duyệt không cho phép lưu dữ liệu cục bộ.',
    };
  }

  return { data: entry, source: 'local' };
}

export async function fetchRsvps(): Promise<{
  data: RsvpEntry[];
  source: 'supabase' | 'local';
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      return { data: data as RsvpEntry[], source: 'supabase' };
    }
    return {
      data: [],
      source: 'supabase',
      error: error?.message || 'Không thể tải danh sách RSVP.',
    };
  }

  try {
    const raw = localStorage.getItem(RSVPS_KEY);
    return { data: raw ? JSON.parse(raw) : [], source: 'local' };
  } catch {
    return { data: [], source: 'local' };
  }
}

export async function createRsvp(input: {
  full_name: string;
  department: string;
  attending: boolean;
  guest_count: number;
  note: string;
}): Promise<{
  data?: RsvpEntry;
  source: 'supabase' | 'local';
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from('rsvps')
      .insert([
        {
          full_name: input.full_name,
          department: input.department,
          attending: input.attending,
          guest_count: input.attending ? input.guest_count : 0,
          note: input.note,
        },
      ])
      .select()
      .single();

    if (error || !data) {
      return {
        source: 'supabase',
        error:
          error?.message || 'Không thể ghi nhận RSVP lên máy chủ. Vui lòng thử lại.',
      };
    }

    return { data: data as RsvpEntry, source: 'supabase' };
  }

  const entry: RsvpEntry = {
    id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    full_name: input.full_name,
    department: input.department,
    attending: input.attending,
    guest_count: input.attending ? input.guest_count : 0,
    note: input.note,
    created_at: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(RSVPS_KEY);
    const current: RsvpEntry[] = raw ? JSON.parse(raw) : [];
    localStorage.setItem(RSVPS_KEY, JSON.stringify([entry, ...current]));
  } catch {
    return {
      source: 'local',
      error: 'Không thể lưu xác nhận vào trình duyệt.',
    };
  }

  return { data: entry, source: 'local' };
}
