import { supabase } from '../lib/supabase';
import { Order, ShippingAddress, User } from '../types';
import { Artwork } from '../types';

interface ProfileRow {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  postal_code: string | null;
}

interface OrderRow {
  id: string;
  subtotal: number;
  shipping: number;
  total: number;
  order_date: string;
  status: string;
  shipping_full_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_postal_code: string;
  order_items: {
    artwork_id: string;
    artwork_data: Artwork;
    quantity: number;
  }[];
}

export function profileToUser(profile: ProfileRow): User {
  return {
    fullName: profile.full_name,
    email: profile.email,
    shippingAddress: {
      fullName: profile.full_name,
      email: profile.email,
      phone: profile.phone || '',
      address: profile.address || '',
      city: profile.city || '',
      state: profile.state || '',
      postalCode: profile.postal_code || ''
    }
  };
}

export async function fetchProfile(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error || !data) return null;
  return profileToUser(data as ProfileRow);
}

export async function updateProfile(userId: string, address: ShippingAddress): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: address.fullName,
      email: address.email,
      phone: address.phone,
      address: address.address,
      city: address.city,
      state: address.state,
      postal_code: address.postalCode,
      updated_at: new Date().toISOString()
    })
    .eq('id', userId);

  if (error) throw error;
}

export async function fetchOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id,
      subtotal,
      shipping,
      total,
      order_date,
      status,
      shipping_full_name,
      shipping_email,
      shipping_phone,
      shipping_address,
      shipping_city,
      shipping_state,
      shipping_postal_code,
      order_items (
        artwork_id,
        artwork_data,
        quantity
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error || !data) return [];

  return (data as OrderRow[]).map((row) => ({
    id: row.id,
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    total: Number(row.total),
    date: row.order_date,
    status: row.status as Order['status'],
    shippingAddress: {
      fullName: row.shipping_full_name,
      email: row.shipping_email,
      phone: row.shipping_phone,
      address: row.shipping_address,
      city: row.shipping_city,
      state: row.shipping_state,
      postalCode: row.shipping_postal_code
    },
    items: (row.order_items || []).map((item) => ({
      artwork: item.artwork_data,
      quantity: item.quantity
    }))
  }));
}

export async function createOrder(
  userId: string,
  order: Order,
  paymentMethod: string
): Promise<void> {
  const { error: orderError } = await supabase.from('orders').insert({
    id: order.id,
    user_id: userId,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    order_date: order.date,
    status: order.status,
    shipping_full_name: order.shippingAddress.fullName,
    shipping_email: order.shippingAddress.email,
    shipping_phone: order.shippingAddress.phone,
    shipping_address: order.shippingAddress.address,
    shipping_city: order.shippingAddress.city,
    shipping_state: order.shippingAddress.state,
    shipping_postal_code: order.shippingAddress.postalCode,
    payment_method: paymentMethod
  });

  if (orderError) throw orderError;

  const orderItems = order.items.map((item) => ({
    order_id: order.id,
    artwork_id: item.artwork.id,
    artwork_data: item.artwork,
    quantity: item.quantity
  }));

  const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
  if (itemsError) throw itemsError;
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(fullName: string, email: string, password: string) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: undefined
    }
  });
}

export async function ensureProfile(userId: string, fullName: string, email: string) {
  const { error } = await supabase.from('profiles').upsert({
    id: userId,
    full_name: fullName,
    email,
    updated_at: new Date().toISOString()
  });
  if (error) throw error;
}

export async function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });
}

export async function resetPassword(email: string) {
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}`
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}
