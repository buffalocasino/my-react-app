import { useState, useEffect } from 'react';
import { Home, ClipboardList, User, Menu, X, LogOut, CheckCircle, Database } from 'lucide-react';

// --- Type Definitions for a better developer experience with TypeScript ---
// Defines the structure of the posts fetched from the backend.
interface Post {
  id: number;
  title: string;
  author: string;
  content: string;
  date: string;
}

// Defines the props for the SidebarItem component.
interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  isActive: boolean;
}

// Defines the props for the LoginPage component.
interface LoginPageProps {
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

// Main App component
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Renders the main content based on the current page state.
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'posts':
        return <PostsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans">
      {!isLoggedIn ? (
        <LoginPage setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <div className="flex">
          {/* Sidebar */}
          <aside className={`fixed z-50 md:sticky top-0 left-0 w-64 h-screen bg-white dark:bg-gray-800 shadow-xl transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                Neon SPA
              </div>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="p-4 space-y-2">
              <SidebarItem icon={<Home />} label="Home" onClick={() => { setCurrentPage('home'); setIsSidebarOpen(false); }} isActive={currentPage === 'home'} />
              <SidebarItem icon={<ClipboardList />} label="Posts" onClick={() => { setCurrentPage('posts'); setIsSidebarOpen(false); }} isActive={currentPage === 'posts'} />
              <SidebarItem icon={<User />} label="Profile" onClick={() => { setCurrentPage('profile'); setIsSidebarOpen(false); }} isActive={currentPage === 'profile'} />
            </nav>
            <div className="absolute bottom-4 left-4 right-4">
              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full flex items-center justify-center p-3 text-red-500 bg-red-100 dark:bg-red-900 dark:text-red-300 rounded-lg font-semibold hover:bg-red-200 dark:hover:bg-red-800 transition-colors duration-200"
              >
                <LogOut className="h-5 w-5 mr-2" />
                <span>Logout</span>
              </button>
            </div>
          </aside>

          {/* Main content area */}
          <main className="flex-1 p-4 md:p-8">
            {/* Mobile Header */}
            <header className="md:hidden flex items-center justify-between mb-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none"
              >
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Neon SPA</h1>
            </header>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-10 min-h-[calc(100vh-64px)] md:min-h-0">
              {renderPage()}
            </div>
          </main>
        </div>
      )}
    </div>
  );
};

// Sidebar Navigation Item
const SidebarItem = ({ icon, label, onClick, isActive }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 text-left ${
      isActive
        ? 'bg-indigo-500 text-white shadow-lg transform scale-105'
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
    }`}
  >
    <div className="h-5 w-5 mr-3">{icon}</div>
    <span className="font-medium">{label}</span>
  </button>
);

// Login Page Component
const LoginPage = ({ setIsLoggedIn }: LoginPageProps) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Renders a success message when the user logs in.
  const LoginSuccessMessage = () => (
    <div className="flex items-center justify-center space-x-2 text-green-600 bg-green-100 p-4 rounded-lg shadow-inner animate-pulse">
      <CheckCircle className="h-6 w-6" />
      <span className="font-semibold">Login successful! Redirecting...</span>
    </div>
  );

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);

    // This is a simplified, client-side-only login for demonstration.
    // In a real application, you would send the email and password to a
    // secure backend API for validation and receive a token.
    if (email && password) {
      setTimeout(() => {
        setIsLoading(false);
        setIsSuccess(true);
        setTimeout(() => setIsLoggedIn(true), 1500);
      }, 1000);
    } else {
      setTimeout(() => {
        setIsLoading(false);
        setIsError(true);
      }, 1000);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 transform hover:scale-105 transition-transform duration-300 ease-in-out">
        <h2 className="text-4xl font-extrabold text-center mb-2 text-indigo-600 dark:text-indigo-400">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
          Sign in to your account
        </p>
        
        {isSuccess && <LoginSuccessMessage />}
        {isError && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-center">
            Invalid email or password.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || isSuccess}
            className="w-full bg-indigo-600 text-white p-3 rounded-lg font-bold shadow-lg hover:bg-indigo-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Logging In...' : 'Log In'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Home Page Content
const HomePage = () => (
  <div className="text-center p-8 md:p-16">
    <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-4 animate-fadeIn">
      Welcome to the Neon SPA!
    </h1>
    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8">
      This is a responsive Single-Page Application built with React and Tailwind CSS.
      Use the sidebar to navigate between pages.
    </p>
    <div className="flex justify-center">
      <Database size={100} className="text-indigo-400 dark:text-indigo-600 animate-pulse-slow" />
    </div>
  </div>
);

// Posts Page Content
const PostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // --- THIS IS THE KEY CHANGE ---
        // Fetching data from your new Node.js backend API
        const response = await fetch('http://localhost:3000/api/posts');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data: Post[] = await response.json();
        setPosts(data);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError("Failed to fetch posts. Check the console and ensure your backend server is running.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">Posts</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6 border-l-4 border-indigo-500 pl-4">
        This data is now being fetched from your own Node.js Express backend, which is securely connected to your Neon database!
      </p>
      
      {isLoading && (
        <div className="flex items-center justify-center space-x-2 text-indigo-600 dark:text-indigo-400 mt-10">
          <svg className="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-lg">Loading posts...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-600 p-4 rounded-lg text-center mt-6">
          {error}
        </div>
      )}

      {!isLoading && posts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">{post.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                By {post.author} on {post.date}
              </p>
              <p className="text-gray-700 dark:text-gray-200">{post.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Profile Page Content
const ProfilePage = () => (
  <div className="p-4 text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-gray-200">User Profile</h2>
    <p className="text-lg text-gray-600 dark:text-gray-400">
      This is the profile page. It would typically display user-specific information.
    </p>
    <div className="mt-8 flex justify-center">
      <User size={100} className="text-indigo-400 dark:text-indigo-600" />
    </div>
  </div>
);

// This is the default export of our React application.
export default App;
