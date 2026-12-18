import { User, UserRole } from '../types';
import { DEMO_USERS } from '../mock/data';

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
  token?: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  pincode: string;
  password?: string;
}

/**
 * Authentication Adapter (Demo / Mock implementation)
 * 
 * DESIGN PRINCIPLE:
 * This interface is architected to be swapped with a real REST/GraphQL API
 * backend in Phase 2. No plain-text passwords or secret credentials are saved.
 */
class DemoAuthAdapter {
  private currentUser: User | null = null;
  private readonly storageKey = 'quantum_dairy_demo_auth_user';

  constructor() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        this.currentUser = JSON.parse(saved);
      } else {
        // Default to Anita Rao (Customer) for instant preview
        this.currentUser = DEMO_USERS.customer;
      }
    } catch {
      this.currentUser = DEMO_USERS.customer;
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  async loginWithPassword(email: string, _password: string): Promise<AuthResponse> {
    await this.delay(400);

    // Match demo user or create a session
    const matchedRole = Object.keys(DEMO_USERS).find(
      (role) => DEMO_USERS[role].email.toLowerCase() === email.toLowerCase()
    );

    const user = matchedRole ? DEMO_USERS[matchedRole] : {
      ...DEMO_USERS.customer,
      email,
      name: email.split('@')[0],
    };

    this.setCurrentUser(user);
    return {
      success: true,
      user,
      token: 'demo_jwt_simulated_token_' + Date.now(),
      message: 'Logged in successfully (Simulated demo mode)',
    };
  }

  async sendOtp(phone: string): Promise<{ success: boolean; message: string; mockOtp: string }> {
    await this.delay(350);
    return {
      success: true,
      message: `Demo OTP sent to ${phone}. Enter '123456' to verify.`,
      mockOtp: '123456',
    };
  }

  async verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
    await this.delay(350);
    if (otp !== '123456' && otp.length !== 6) {
      return { success: false, message: 'Invalid OTP. Please enter 123456 for demo verification.' };
    }

    const user: User = {
      ...DEMO_USERS.customer,
      phone,
    };
    this.setCurrentUser(user);

    return {
      success: true,
      user,
      token: 'demo_jwt_otp_token_' + Date.now(),
      message: 'Mobile number verified successfully',
    };
  }

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    await this.delay(450);

    const newUser: User = {
      id: `usr_cust_${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      preferences: {
        whatsappUpdates: true,
        smsAlerts: true,
        doorstepBagProvided: true,
      },
    };

    this.setCurrentUser(newUser);
    return {
      success: true,
      user: newUser,
      token: 'demo_jwt_reg_token_' + Date.now(),
      message: 'Account registered successfully',
    };
  }

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    await this.delay(300);
    return {
      success: true,
      message: `Password reset link simulated and dispatched to ${email}.`,
    };
  }

  async resetPassword(_token: string, _newPass: string): Promise<{ success: boolean; message: string }> {
    await this.delay(300);
    return {
      success: true,
      message: 'Password reset simulation complete. You may now log in.',
    };
  }

  switchRole(targetRole: UserRole): User | null {
    if (targetRole === 'guest') {
      this.currentUser = null;
      localStorage.removeItem(this.storageKey);
      return null;
    }

    const demoUser = DEMO_USERS[targetRole];
    if (demoUser) {
      this.setCurrentUser(demoUser);
      return demoUser;
    }
    return null;
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem(this.storageKey);
  }

  private setCurrentUser(user: User): void {
    this.currentUser = user;
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(user));
    } catch (e) {
      console.error('Failed to persist demo user session', e);
    }
  }

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const authAdapter = new DemoAuthAdapter();

