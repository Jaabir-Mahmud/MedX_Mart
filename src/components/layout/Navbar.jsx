import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCartStore } from '@/stores/cartStore';
import { medicines } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { 
  signInWithEmail, 
  signUpWithEmail, 
  signInWithGoogle, 
  signOutUser, 
  onAuthStateChange,
  resetPassword
} from '@/services/authService';
import { 
  Heart, 
  Menu, 
  Search, 
  ShoppingCart, 
  User, 
  Globe,
  Clock,
  LogIn,
  UserPlus,
  ChevronDown,
  Chrome,
  LogOut,
  Settings,
  Mail
} from 'lucide-react';

export function Navbar() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { toggleCart, getTotalItems } = useCartStore();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: ''
  });
  const totalItems = getTotalItems();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Listen for authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    medicine.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    medicine.company.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5); // Limit to 5 results

  const handleSearchSelect = (medicine) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    navigate('/shop');
  };

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'ES', name: 'Español' },
    { code: 'FR', name: 'Français' },
    { code: 'DE', name: 'Deutsch' },
    { code: 'IT', name: 'Italiano' },
    { code: 'ZH', name: '中文' }
  ];

  const handleLanguageChange = (languageCode) => {
    setSelectedLanguage(languageCode);
    // Here you would typically integrate with an i18n library
    console.log('Language changed to:', languageCode);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let result;

      if (authMode === 'login') {
        result = await signInWithEmail(formData.email, formData.password);
      } else {
        // Validate passwords match for signup
        if (formData.password !== formData.confirmPassword) {
          toast({
            title: "Error",
            description: "Passwords don't match",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }
        result = await signUpWithEmail(formData.email, formData.password, formData.displayName);
      }

      if (result.success) {
        toast({
          title: "Success",
          description: result.message
        });
        setIsAuthOpen(false);
        setFormData({ email: '', password: '', confirmPassword: '', displayName: '' });
      } else {
        toast({
          title: "Error",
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

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithGoogle();
      if (result.success) {
        toast({
          title: "Success",
          description: result.message
        });
        setIsAuthOpen(false);
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign in with Google",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const result = await signOutUser();
      if (result.success) {
        toast({
          title: "Success",
          description: result.message
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive"
      });
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      toast({
        title: "Error",
        description: "Please enter your email address first",
        variant: "destructive"
      });
      return;
    }

    try {
      const result = await resetPassword(formData.email);
      if (result.success) {
        toast({
          title: "Success",
          description: result.message
        });
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send reset email",
        variant: "destructive"
      });
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 medical-gradient rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MedX-Mart</h1>
              <p className="text-xs text-muted-foreground">Trusted Medicine</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/shop" className="text-sm font-medium hover:text-primary transition-colors">
              Shop
            </Link>
            <Link to="/categories" className="text-sm font-medium hover:text-primary transition-colors">
              Categories
            </Link>
            <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Digital Clock */}
            <div className="hidden sm:flex items-center space-x-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
              <Clock className="w-3 h-3" />
              <span>{currentTime.toLocaleTimeString()}</span>
            </div>

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <Globe className="w-4 h-4 mr-1" />
                  {selectedLanguage}
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((language) => (
                  <DropdownMenuItem
                    key={language.code}
                    onClick={() => handleLanguageChange(language.code)}
                    className={selectedLanguage === language.code ? 'bg-accent' : ''}
                  >
                    {language.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search */}
            <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="hover:bg-accent">
                  <Search className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                <DialogHeader className="space-y-3">
                  <DialogTitle className="text-left text-xl font-semibold text-gray-900 dark:text-gray-100">
                    🔍 Search Medicines
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, generic name, or company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    />
                  </div>
                  {searchQuery && (
                    <div className="space-y-2 max-h-80 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-md p-3 bg-gray-50 dark:bg-gray-800">
                      {filteredMedicines.length > 0 ? (
                        <>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            Found {filteredMedicines.length} result{filteredMedicines.length !== 1 ? 's' : ''}
                          </p>
                          {filteredMedicines.map((medicine) => (
                            <div
                              key={medicine.id}
                              className="flex items-center space-x-3 p-3 hover:bg-white dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-all duration-200 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800"
                              onClick={() => handleSearchSelect(medicine)}
                            >
                              <img
                                src={medicine.image}
                                alt={medicine.name}
                                className="w-12 h-12 rounded-lg object-cover border border-gray-200 dark:border-gray-600"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold truncate text-gray-900 dark:text-gray-100">{medicine.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{medicine.genericName}</p>
                                <p className="text-xs text-gray-400 dark:text-gray-500">{medicine.company}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-bold text-blue-600 dark:text-blue-400">${medicine.price}</p>
                                {medicine.discountPct > 0 && (
                                  <p className="text-xs text-green-600 dark:text-green-400 font-medium">-{medicine.discountPct}% OFF</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </>
                      ) : (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="w-8 h-8 text-gray-400" />
                          </div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                            No medicines found
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            Try searching with different keywords
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                  {!searchQuery && (
                    <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Search our medicine catalog
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Type medicine name, generic name, or company
                      </p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            {/* Cart */}
            <Button
              variant="ghost"
              size="sm"
              className="relative"
              onClick={toggleCart}
            >
              <ShoppingCart className="w-4 h-4" />
              {totalItems > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </Badge>
              )}
            </Button>

            {/* User Profile / Auth */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-accent flex items-center space-x-2">
                    {user.photoURL ? (
                      <img 
                        src={user.photoURL} 
                        alt={user.displayName || 'User'} 
                        className="w-5 h-5 rounded-full"
                      />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline text-sm">
                      {user.displayName || 'User'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="font-medium">
                    <User className="w-4 h-4 mr-2" />
                    {user.displayName || 'User Profile'}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Mail className="w-4 h-4 mr-2" />
                    {user.email}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Dialog open={isAuthOpen} onOpenChange={setIsAuthOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-accent">
                    <User className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                <DialogHeader className="space-y-3">
                  <DialogTitle className="text-left text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {authMode === 'login' ? '👋 Welcome Back!' : '🚀 Join MedX-Mart'}
                  </DialogTitle>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-left">
                    {authMode === 'login' 
                      ? 'Sign in to your account to continue'
                      : 'Create your account to get started'
                    }
                  </p>
                </DialogHeader>
                <form onSubmit={handleAuthSubmit} className="space-y-6">
                  <div className="space-y-4">
                    {authMode === 'signup' && (
                      <div className="space-y-2">
                        <Label htmlFor="displayName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Full Name
                        </Label>
                        <Input 
                          id="displayName" 
                          name="displayName"
                          type="text" 
                          placeholder="Enter your full name" 
                          value={formData.displayName}
                          onChange={handleInputChange}
                          className="h-11 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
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
                        className="h-11 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Password
                      </Label>
                      <Input 
                        id="password" 
                        name="password"
                        type="password" 
                        placeholder="Enter your password" 
                        required 
                        value={formData.password}
                        onChange={handleInputChange}
                        className="h-11 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400"
                      />
                    </div>
                    {authMode === 'signup' && (
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Confirm Password
                        </Label>
                        <Input 
                          id="confirmPassword" 
                          name="confirmPassword"
                          type="password" 
                          placeholder="Confirm your password" 
                          required 
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="h-11 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400"
                        />
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full h-11 medical-gradient text-white font-semibold text-base hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Please wait...</span>
                        </div>
                      ) : authMode === 'login' ? (
                        <>
                          <LogIn className="w-5 h-5 mr-2" />
                          Sign In to Account
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-5 h-5 mr-2" />
                          Create My Account
                        </>
                      )}
                    </Button>
                    
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-300 dark:border-gray-600" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white dark:bg-gray-900 px-3 text-gray-500 dark:text-gray-400 font-medium">or</span>
                      </div>
                    </div>
                    
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isLoading}
                      onClick={handleGoogleSignIn}
                      className="w-full h-11 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium disabled:opacity-50"
                    >
                      <Chrome className="w-5 h-5 mr-2 text-blue-500" />
                      Continue with Google
                    </Button>
                    
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-300 dark:border-gray-600" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white dark:bg-gray-900 px-3 text-gray-500 dark:text-gray-400 font-medium">or</span>
                      </div>
                    </div>
                    
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-11 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium"
                      onClick={() => {
                        setAuthMode(authMode === 'login' ? 'signup' : 'login');
                        setFormData({ email: '', password: '', confirmPassword: '', displayName: '' });
                      }}
                    >
                      {authMode === 'login' 
                        ? "Create new account instead" 
                        : "Sign in to existing account"
                      }
                    </Button>
                  </div>
                  
                  {authMode === 'login' && (
                    <div className="text-center">
                      <Button
                        type="button"
                        variant="link"
                        onClick={handleForgotPassword}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                      >
                        Forgot your password?
                      </Button>
                    </div>
                  )}
                </form>
              </DialogContent>
            </Dialog>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-6">
                  <Link 
                    to="/" 
                    className="flex items-center space-x-2 text-lg font-medium hover:text-primary transition-colors"
                  >
                    Home
                  </Link>
                  <Link 
                    to="/shop" 
                    className="flex items-center space-x-2 text-lg font-medium hover:text-primary transition-colors"
                  >
                    Shop
                  </Link>
                  <Link 
                    to="/categories" 
                    className="flex items-center space-x-2 text-lg font-medium hover:text-primary transition-colors"
                  >
                    Categories
                  </Link>
                  <Link 
                    to="/about" 
                    className="flex items-center space-x-2 text-lg font-medium hover:text-primary transition-colors"
                  >
                    About
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}