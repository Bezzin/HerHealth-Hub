import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import {
  Heart,
  MessageCircle,
  Baby,
  Calendar,
  Activity,
  BookOpen,
  LogOut,
  User,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

interface PregnancyProfile {
  id: number;
  currentWeek: number;
  currentTrimester: number;
  dueDate: string;
  pregnancyType: string;
}

const BABY_SIZE_BY_WEEK: Record<number, { size: string; comparison: string }> =
  {
    8: { size: "1.6 cm", comparison: "Kidney bean" },
    12: { size: "5.4 cm", comparison: "Plum" },
    16: { size: "11.6 cm", comparison: "Avocado" },
    20: { size: "25.6 cm", comparison: "Banana" },
    24: { size: "30 cm", comparison: "Cantaloupe" },
    28: { size: "37.6 cm", comparison: "Large eggplant" },
    32: { size: "42.4 cm", comparison: "Squash" },
    36: { size: "47.4 cm", comparison: "Romaine lettuce" },
    40: { size: "51.2 cm", comparison: "Pumpkin" },
  };

const getClosestWeek = (week: number) => {
  const weeks = Object.keys(BABY_SIZE_BY_WEEK)
    .map(Number)
    .sort((a, b) => a - b);
  return (
    weeks.find((w) => w >= week) || weeks[weeks.length - 1]
  );
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [profile, setProfile] = useState<PregnancyProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch("/api/pregnancy-profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.status === 404) {
        // No profile yet, redirect to onboarding
        setLocation("/pregnancy-onboarding");
        return;
      }

      if (!response.ok) throw new Error("Failed to fetch profile");

      const data = await response.json();
      setProfile(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load your pregnancy profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-16 w-16 text-pink-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const daysUntilDue = profile
    ? Math.ceil(
        (new Date(profile.dueDate).getTime() - new Date().getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  const progressPercentage = profile
    ? ((profile.currentWeek / 40) * 100).toFixed(0)
    : 0;

  const closestWeek = profile ? getClosestWeek(profile.currentWeek) : 8;
  const babyInfo = BABY_SIZE_BY_WEEK[closestWeek];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600 text-lg">
            You're doing amazing! Here's your pregnancy journey at a glance.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Pregnancy Progress Card */}
          <Card className="p-6 shadow-lg bg-gradient-to-br from-pink-500 to-purple-600 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">
                  Week {profile?.currentWeek}
                </h2>
                <p className="text-pink-100">
                  Trimester {profile?.currentTrimester} • {daysUntilDue} days to
                  go
                </p>
              </div>
              <Baby className="h-12 w-12 opacity-80" />
            </div>
            <Progress value={Number(progressPercentage)} className="mb-4 h-3" />
            <p className="text-sm text-pink-50">
              {progressPercentage}% through your pregnancy
            </p>
            <div className="mt-4 pt-4 border-t border-pink-300">
              <p className="text-sm font-semibold mb-1">Baby's size:</p>
              <p className="text-lg">
                About {babyInfo.size} • Like a {babyInfo.comparison}
              </p>
            </div>
          </Card>

          {/* Chat with Midwife Card */}
          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-pink-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Chat with Emma
                </h2>
                <p className="text-sm text-gray-600">Your AI Midwife</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6">
              Get instant answers to your pregnancy questions, 24/7. Emma is
              here to support you with evidence-based guidance and reassurance.
            </p>
            <Button
              onClick={() => setLocation("/midwife-chat")}
              className="w-full bg-pink-600 hover:bg-pink-700 text-lg py-6"
            >
              Start Chatting
              <MessageCircle className="ml-2 h-5 w-5" />
            </Button>
          </Card>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Appointments</h3>
            </div>
            <p className="text-sm text-gray-600">
              Book consultations with real midwives
            </p>
          </Card>

          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Activity className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Track Symptoms</h3>
            </div>
            <p className="text-sm text-gray-600">
              Log your pregnancy symptoms and milestones
            </p>
          </Card>

          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Resources</h3>
            </div>
            <p className="text-sm text-gray-600">
              Learn about your pregnancy week by week
            </p>
          </Card>
        </div>

        {/* Weekly Tip Card */}
        <Card className="p-6 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <Heart className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Tip for Week {profile?.currentWeek}
              </h3>
              <p className="text-gray-700">
                {profile && profile.currentTrimester === 1 &&
                  "Stay hydrated and eat small, frequent meals to help with nausea. Don't hesitate to rest when you need to - your body is working hard!"}
                {profile && profile.currentTrimester === 2 &&
                  "This is a great time to start thinking about prenatal classes and preparing your nursery. You might feel more energetic - enjoy it!"}
                {profile && profile.currentTrimester === 3 &&
                  "Practice your breathing techniques and finalize your birth plan. Pack your hospital bag and don't forget to take care of yourself!"}
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Links */}
        <div className="mt-6 flex gap-4 justify-center">
          <Button
            variant="outline"
            onClick={() => setLocation("/profile")}
            className="gap-2"
          >
            <User className="h-4 w-4" />
            My Profile
          </Button>
          <Button variant="outline" onClick={logout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
