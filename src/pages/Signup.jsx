import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  signUpWithEmail, 
  signInWithGoogle, 
  onAuthStateChange
} from '@/services/authService';
import { 
  Heart, 
  UserPlus,
  Mail,
  Lock,
  User,
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
  Shield,
  Rocket,
  CheckCircle
} from 'lucide-react';

export function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Get the previous page from location state or default to home
  const from = location.state?.from?.pathname || '/';

  // Listen for authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      if (user) {
        navigate(from, { replace: true }); // Redirect to previous page
      }
    });
    return () => unsubscribe();
  }, [navigate, from]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords don't match. Please try again.",
        variant: "destructive"
      });
      setIsLoading(false);
      return;
    }

    try {
      const result = await signUpWithEmail(formData.email, formData.password, formData.displayName);

      if (result.success) {
        toast({
          title: "Account Created!",
          description: result.message
        });
        navigate(from, { replace: true });
      } else {
        toast({
          title: "Signup Failed",
          description: result.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithGoogle();
      if (result.success) {
        toast({
          title: "Welcome to MedX-Mart!",
          description: result.message
        });
        navigate(from, { replace: true });
      } else {
        toast({
          title: "Signup Failed",
          description: result.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign up with Google",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        {/* Floating 3D Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-green-200/30 dark:bg-green-800/30 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-32 left-20 w-16 h-16 bg-blue-200/30 dark:bg-blue-800/30 rounded-full blur-xl animate-float-delayed"></div>
        <div className="absolute bottom-20 right-32 w-24 h-24 bg-purple-200/30 dark:bg-purple-800/30 rounded-full blur-xl animate-float-slow"></div>
        <div className="absolute bottom-32 left-10 w-14 h-14 bg-orange-200/30 dark:bg-orange-800/30 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-1/2 left-1/4 w-18 h-18 bg-pink-200/30 dark:bg-pink-800/30 rounded-full blur-xl animate-float-delayed"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.3)_1px,transparent_0)] [background-size:50px_50px]"></div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Enhanced Back Button with 3D effect */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              asChild 
              className="group text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transform hover:scale-105 transition-all duration-200 hover:shadow-lg backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/20 rounded-xl"
            >
              <Link to="/" className="flex items-center gap-2 px-4 py-2">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Enhanced Brand Header with 3D effects */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-4 hover:opacity-80 transition-all duration-300 group">
              <div className="relative">
                <div className="w-16 h-16 medical-gradient rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative overflow-hidden">
                  {/* 3D shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Heart className="w-8 h-8 text-white relative z-10 group-hover:animate-pulse" />
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 w-16 h-16 medical-gradient rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>
              <div className="text-left">
                <h1 className="text-3xl font-bold text-foreground bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                  MedX-Mart
                </h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Trusted Medicine
                </p>
              </div>
            </Link>
          </div>

          {/* Enhanced Signup Card with 3D effects */}
          <Card className="shadow-2xl border-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden rounded-3xl">
            {/* Card shine effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
            
            <CardHeader className="space-y-4 text-center relative z-10 pb-8">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/50 dark:to-blue-900/50 rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300">
                  <Rocket className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Join MedX-Mart
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400 text-base">
                Create your account to start your trusted medicine journey
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6 relative z-10">
              {/* Enhanced Google Sign-Up Button with 3D effects */}
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
                onClick={handleGoogleSignUp}
                className="w-full h-14 border-2 border-green-200/50 dark:border-green-800/50 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20 font-semibold disabled:opacity-50 flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] hover:-translate-y-1 rounded-2xl relative overflow-hidden group"
              >
                {/* Button shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                
                <svg className="w-6 h-6 relative z-10" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="relative z-10">Quick Start with Google</span>
              </Button>
              
              {/* Enhanced Divider with 3D effect */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t-2 border-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />
                </div>
                <div className="relative flex justify-center text-sm uppercase">
                  <span className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-6 py-2 text-gray-500 dark:text-gray-400 font-semibold rounded-full border border-gray-200 dark:border-gray-700 shadow-lg">
                    or create account with email
                  </span>
                </div>
              </div>

              {/* Enhanced Email Signup Form */}
              <form onSubmit={handleEmailSignup} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="displayName" className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                      <User className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    Full Name
                  </Label>
                  <Input 
                    id="displayName" 
                    name="displayName"
                    type="text" 
                    placeholder="Enter your full name" 
                    value={formData.displayName}
                    onChange={handleInputChange}
                    className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 focus:border-green-500 dark:focus:border-green-400 rounded-xl shadow-lg focus:shadow-xl transition-all duration-300 backdrop-blur-sm hover:scale-[1.02] focus:scale-[1.02]"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center">
                      <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    Email Address
                  </Label>
                  <Input 
                    id="email" 
                    name="email"
                    type="email" 
                    placeholder="Enter your email address" 
                    required 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 focus:border-green-500 dark:focus:border-green-400 rounded-xl shadow-lg focus:shadow-xl transition-all duration-300 backdrop-blur-sm hover:scale-[1.02] focus:scale-[1.02]"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-lg flex items-center justify-center">
                      <Lock className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    Password
                  </Label>
                  <div className="relative">
                    <Input 
                      id="password" 
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password" 
                      required 
                      value={formData.password}
                      onChange={handleInputChange}
                      className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 focus:border-green-500 dark:focus:border-green-400 pr-12 rounded-xl shadow-lg focus:shadow-xl transition-all duration-300 backdrop-blur-sm hover:scale-[1.02] focus:scale-[1.02]"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1 h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-110"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/50 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input 
                      id="confirmPassword" 
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password" 
                      required 
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 focus:border-green-500 dark:focus:border-green-400 pr-12 rounded-xl shadow-lg focus:shadow-xl transition-all duration-300 backdrop-blur-sm hover:scale-[1.02] focus:scale-[1.02]"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1 h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-110"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full h-14 medical-gradient text-white font-bold text-lg hover:opacity-90 transition-all duration-300 disabled:opacity-50 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] hover:-translate-y-1 rounded-2xl relative overflow-hidden group"
                >
                  {/* Button shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  
                  {isLoading ? (
                    <div className="flex items-center space-x-3 relative z-10">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Creating account...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 relative z-10">
                      <UserPlus className="w-5 h-5" />
                      <span>Create My Account</span>
                    </div>
                  )}
                </Button>
              </form>

              {/* Enhanced Login Link */}
              <div className="text-center pt-6 border-t-2 border-gray-100 dark:border-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Already have an account?
                </p>
                <Button 
                  variant="outline" 
                  asChild 
                  className="w-full h-12 border-2 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                >
                  <Link to="/login" className="flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Sign In Here
                  </Link>
                </Button>
              </div>

              {/* Additional Features Section */}
              <div className="pt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 bg-gray-50/50 dark:bg-gray-800/50 rounded-lg p-3 backdrop-blur-sm">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span>Secure & Safe</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 bg-gray-50/50 dark:bg-gray-800/50 rounded-lg p-3 backdrop-blur-sm">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span>Trusted Medicine</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: -2s;
        }
        
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
          animation-delay: -4s;
        }
      `}</style>
    </div>
  );
}