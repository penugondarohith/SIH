// Simple user store for registration and login verification
interface RegisteredUser {
  email: string;
  password: string;
  name: string;
  organizationName?: string;
  phone: string;
  location: string;
  userType: 'farmer' | 'pharma';
}

class UserStore {
  private users: RegisteredUser[] = [];

  registerUser(userData: RegisteredUser): boolean {
    // Check if user already exists
    const existingUser = this.users.find(user => user.email === userData.email);
    if (existingUser) {
      return false; // User already exists
    }

    this.users.push(userData);
    return true;
  }

  loginUser(email: string, password: string): RegisteredUser | null {
    const user = this.users.find(user => user.email === email && user.password === password);
    return user || null;
  }

  getAllUsers(): RegisteredUser[] {
    return this.users;
  }
}

// Create a singleton instance
export const userStore = new UserStore();

// Email validation
export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
  if (!email) {
    return { isValid: false, error: "Email is required" };
  }
  
  if (!email.endsWith('@gmail.com')) {
    return { isValid: false, error: "Email must end with @gmail.com" };
  }
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: "Please enter a valid Gmail address" };
  }
  
  return { isValid: true };
};

// Password validation
export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
  if (!password) {
    return { isValid: false, error: "Password is required" };
  }
  
  if (password.length < 6) {
    return { isValid: false, error: "Password must be at least 6 characters long" };
  }
  
  // Only allow characters, numbers, @, -, #
  const passwordRegex = /^[a-zA-Z0-9@#-]+$/;
  if (!passwordRegex.test(password)) {
    return { isValid: false, error: "Password can only contain letters, numbers, @, -, and #" };
  }
  
  return { isValid: true };
};