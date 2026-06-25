import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, ArrowLeft, BookOpen, MapPin } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 text-center">
      <div className="max-w-md w-full p-8 bg-white border border-secondary/15 shadow-2xl rounded-sm space-y-6">
        {/* Error icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-secondary border border-secondary/20">
          <AlertCircle className="w-9 h-9 animate-bounce" />
        </div>

        {/* Informative Error */}
        <div className="space-y-2">
          <h1 className="font-serif text-5xl font-bold text-primary">404</h1>
          <h2 className="font-serif text-2xl font-bold text-primary">Recipe Not Found</h2>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            Apologies! The culinary path or secret manuscript page you are requesting appears to have been misplaced. Let us guide you back to safety.
          </p>
        </div>

        {/* Safe navigation recover lines */}
        <div className="grid grid-cols-1 gap-3.5 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-primary text-cream font-serif font-bold py-3 text-xs tracking-wider uppercase hover:bg-secondary hover:text-dark transition-all rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back Home
          </button>

          <button
            onClick={() => navigate('/menu')}
            className="w-full bg-transparent text-primary hover:text-secondary border border-secondary/40 hover:border-secondary py-3 text-xs tracking-wider uppercase rounded-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <BookOpen className="w-4 h-4" /> Read Sensory Menu
          </button>
        </div>

        {/* Support lines */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-[10px] text-gray-400">
          <MapPin className="w-3.5 h-3.5 text-secondary" />
          <span>Need help finding us? Call +91 484 255555</span>
        </div>
      </div>
    </div>
  );
}
