import { Heart, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Hero() {
  const [, setLocation] = useLocation();

  return (
    <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-8 w-8 text-pink-600" />
              <span className="text-pink-600 font-semibold text-lg">HerHealth Hub</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Your Pregnancy Journey,{" "}
              <span className="text-pink-600">Supported 24/7</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Chat with Emma, your AI midwife, anytime you need answers, reassurance, or guidance.
              Get evidence-based support throughout your pregnancy journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                className="bg-pink-600 text-white px-8 py-6 rounded-lg font-semibold hover:bg-pink-700 transition-colors text-lg"
                onClick={() => setLocation('/signup')}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Start Chatting - Free
              </Button>
              <Button
                variant="outline"
                className="border-2 border-pink-300 px-8 py-6 rounded-lg font-semibold hover:bg-pink-50 transition-colors text-lg"
                onClick={() => document.querySelector('.features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="text-pink-600" size={20} />
                <span className="text-sm text-gray-700 font-medium">Available 24/7</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="text-pink-600" size={20} />
                <span className="text-sm text-gray-700 font-medium">Evidence-Based</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="text-pink-600" size={20} />
                <span className="text-sm text-gray-700 font-medium">Instant Answers</span>
              </div>
            </div>

            {/* Quick Start CTA */}
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 border border-pink-200 rounded-xl p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Get Started in 2 Minutes
                </h3>
                <p className="text-gray-700 mb-4">
                  Create your free account and start chatting with Emma, your personal AI midwife
                </p>
                <Button
                  className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
                  onClick={() => setLocation('/signup')}
                >
                  Join HerHealth Hub
                </Button>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Happy pregnant woman"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-900">Emma is Online</span>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-pink-600 text-white p-4 rounded-xl shadow-lg">
              <p className="text-sm font-semibold">Join 1,000+ Expecting Parents</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
