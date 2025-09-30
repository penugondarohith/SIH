import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// SVG icons will be used directly in the component
import { userStore, validateEmail, validatePassword } from "./UserStore";
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AuthPageProps {
  mode: 'login' | 'signup';
  userType?: 'farmer' | 'pharma';
  onNavigate: (page: string) => void;
  onLogin: (userType: 'farmer' | 'pharma') => void;
}

export function AuthPage({ mode, userType, onNavigate, onLogin }: AuthPageProps) {
  const [selectedUserType, setSelectedUserType] = useState<'farmer' | 'pharma'>(userType || 'farmer');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    organizationName: '',
    phone: '',
    location: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Validate email
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      setErrors(prev => ({ ...prev, email: emailValidation.error || '' }));
      return;
    }
    
    // Validate password
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      setErrors(prev => ({ ...prev, password: passwordValidation.error || '' }));
      return;
    }
    
    if (mode === 'signup') {
      // Validate required fields for signup
      if (!formData.name || !formData.phone || !formData.location) {
        setErrors(prev => ({ ...prev, general: 'Please fill in all required fields' }));
        return;
      }
      
      if (selectedUserType === 'pharma' && !formData.organizationName) {
        setErrors(prev => ({ ...prev, general: 'Company name is required for pharma companies' }));
        return;
      }
      
      // Register user
      const success = userStore.registerUser({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        organizationName: formData.organizationName,
        phone: formData.phone,
        location: formData.location,
        userType: selectedUserType
      });
      
      if (!success) {
        setErrors(prev => ({ ...prev, general: 'User with this email already exists' }));
        return;
      }
      
      toast.success(`Account created successfully! Welcome to Veritas.`);
      onLogin(selectedUserType);
      onNavigate(selectedUserType === 'farmer' ? 'farmer-portal' : 'pharma-portal');
    } else {
      // Login
      const user = userStore.loginUser(formData.email, formData.password);
      
      if (!user) {
        setErrors(prev => ({ ...prev, general: 'Invalid email or password' }));
        return;
      }
      
      if (userType && user.userType !== userType) {
        setErrors(prev => ({ ...prev, general: `This account is not registered as a ${userType}` }));
        return;
      }
      
      toast.success(`Welcome back${user.name ? `, ${user.name}` : ''}!`);
      onLogin(user.userType);
      onNavigate(user.userType === 'farmer' ? 'farmer-portal' : 'pharma-portal');
    }
  };

  return (
    <div className="min-h-screen py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30"></div>
      
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1502943693086-33b5b1cfdf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBmaWVsZCUyMHBsYW50c3xlbnwxfHx8fDE3NTkxMzkwODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Agricultural backdrop"
          className="fixed inset-0 w-full h-full object-cover opacity-5 pointer-events-none"
        />
      </div>
      
      <Card className="max-w-md mx-auto bg-white/80 backdrop-blur-sm shadow-veritas-lg border-0 relative z-10">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <svg className="h-10 w-10 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-sm"></div>
            </div>
            <span className="text-3xl font-bold text-gradient">Veritas</span>
          </div>
          <CardTitle className="text-2xl text-center">
            {mode === 'login' ? 'Welcome Back' : 'Join Veritas'}
          </CardTitle>
          <CardDescription>
            {mode === 'login' 
              ? 'Sign in to your account to continue' 
              : 'Create your account to get started'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center">
              <svg className="h-4 w-4 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-red-700">{errors.general}</span>
            </div>
          )}
          
          <Tabs defaultValue={selectedUserType} onValueChange={(value) => setSelectedUserType(value as 'farmer' | 'pharma')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="farmer" className="flex items-center">
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Farmer
              </TabsTrigger>
              <TabsTrigger value="pharma" className="flex items-center">
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Pharma
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="farmer" className="mt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <>
                    <div>
                      <Label htmlFor="farmer-name">Full Name</Label>
                      <div className="relative">
                        <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <Input
                          id="farmer-name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="farmer-phone">Phone Number</Label>
                      <Input
                        id="farmer-phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="farmer-location">Farm Location</Label>
                      <Input
                        id="farmer-location"
                        placeholder="Enter your farm location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}
                <div>
                  <Label htmlFor="farmer-email">Email</Label>
                  <div className="relative">
                    <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                    <Input
                      id="farmer-email"
                      type="email"
                      placeholder="Enter your Gmail address"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500 mt-1 flex items-center">
                        <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label htmlFor="farmer-password">Password</Label>
                  <div className="relative">
                    <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <Input
                      id="farmer-password"
                      type="password"
                      placeholder="Enter your password (letters, numbers, @, -, #)"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`pl-10 ${errors.password ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.password && (
                      <p className="text-sm text-red-500 mt-1 flex items-center">
                        <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.password}
                      </p>
                    )}
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  {mode === 'login' ? 'Sign In as Farmer' : 'Create Farmer Account'}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="pharma" className="mt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <>
                    <div>
                      <Label htmlFor="pharma-name">Contact Person Name</Label>
                      <div className="relative">
                        <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <Input
                          id="pharma-name"
                          placeholder="Enter contact person name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="pharma-org">Company Name</Label>
                      <div className="relative">
                        <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <Input
                          id="pharma-org"
                          placeholder="Enter company name"
                          value={formData.organizationName}
                          onChange={(e) => handleInputChange('organizationName', e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="pharma-phone">Phone Number</Label>
                      <Input
                        id="pharma-phone"
                        placeholder="Enter company phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="pharma-location">Company Location</Label>
                      <Input
                        id="pharma-location"
                        placeholder="Enter company location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}
                <div>
                  <Label htmlFor="pharma-email">Email</Label>
                  <div className="relative">
                    <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                    <Input
                      id="pharma-email"
                      type="email"
                      placeholder="Enter company Gmail address"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500 mt-1 flex items-center">
                        <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label htmlFor="pharma-password">Password</Label>
                  <div className="relative">
                    <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <Input
                      id="pharma-password"
                      type="password"
                      placeholder="Enter your password (letters, numbers, @, -, #)"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`pl-10 ${errors.password ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.password && (
                      <p className="text-sm text-red-500 mt-1 flex items-center">
                        <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.password}
                      </p>
                    )}
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  {mode === 'login' ? 'Sign In as Pharma Company' : 'Create Company Account'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => onNavigate(mode === 'login' ? 'signup' : 'login')}
                className="ml-1 text-primary hover:underline font-medium"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}