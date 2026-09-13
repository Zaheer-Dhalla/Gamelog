import { reactive } from 'vue';
import { supabase } from '@/supabase';
import type { Session } from '@supabase/supabase-js';

export const authStore = reactive({
  isLoggedIn: false,
  userId: '',
  username: '',
  email: '',
  isInitializing: true,

  async initialize() {
    const { data } = await supabase.auth.getSession();
    this.updateState(data.session);
    this.isInitializing = false;
  },

  updateState(session: Session | null) {
    this.isLoggedIn = !!session;
    if (session) {
      this.userId = session.user.id;
      this.username = session.user.user_metadata?.username || 'User';
      this.email = session.user.email || '';
    } else {
      this.userId = '';
      this.username = '';
      this.email = '';
    }
  }
});