import { reactive } from 'vue';
import { supabase } from '@/supabase';
import type { Session } from '@supabase/supabase-js';

export const authStore = reactive({
  isLoggedIn: false,
  userId: '',
  username: '',
  email: '',
  avatarUrl: '',
  isInitializing: true,

  async initialize() {
    const { data } = await supabase.auth.getSession();
    this.updateState(data.session);

    if (this.isLoggedIn) {
      await this.refreshProfile();
    }

    this.isInitializing = false;
  },

  updateState(session: Session | null) {
    this.isLoggedIn = !!session;
    if (session) {
      this.userId = session.user.id;
      this.email = session.user.email || '';
      // Fallback to metadata ONLY if username is currently empty to prevent total void
      if (!this.username) {
        this.username = session.user.user_metadata?.username || 'User';
      }
      if (!this.avatarUrl) {
        this.avatarUrl = session.user.user_metadata?.avatar_url || '';
      }
    } else {
      this.userId = '';
      this.username = '';
      this.email = '';
      this.avatarUrl = '';
    }
  },

  async refreshProfile() {
    const { data, error } = await supabase
      .from('profiles')
      .select('username, avatar_url')
      .eq('id', this.userId)
      .single();

    if (!error && data) {
      this.username = data.username;
      this.avatarUrl = data.avatar_url;
    } else if (error) {
      console.error('Error refreshing profile:', error);
    }
  }
});