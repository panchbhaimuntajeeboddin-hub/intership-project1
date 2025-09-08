import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InternshipCard } from "@/components/internship-card";
import { Chatbot } from "@/components/chatbot";
import { LanguageToggle } from "@/components/language-toggle";
import { useAuth } from "../hooks/use-auth";
import { getAuthHeaders } from "../lib/auth";
import { 
  FileText, 
  Heart, 
  MessageSquare, 
  Bell, 
  HelpCircle, 
  Calendar,
  Award,
  TrendingUp,
  CheckCircle
} from "lucide-react";

interface DashboardStats {
  saved: number;
  applied: number;
  interviews: number;
  offers: number;
}

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch dashboard stats
  const { data: stats } = useQuery({
    queryKey: ['/api/dashboard/stats'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/stats', {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch stats');
      const data = await response.json();
      return data as DashboardStats;
    },
  });

  // Fetch saved internships
  const { data: savedInternships } = useQuery({
    queryKey: ['/api/saved-internships'],
    queryFn: async () => {
      const response = await fetch('/api/saved-internships', {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch saved internships');
      return response.json();
    },
  });

  // Fetch applied internships
  const { data: appliedInternships } = useQuery({
    queryKey: ['/api/applied-internships'],
    queryFn: async () => {
      const response = await fetch('/api/applied-internships', {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch applied internships');
      return response.json();
    },
  });

  // Fetch AI recommendations
  const { data: recommendations } = useQuery({
    queryKey: ['/api/internships/recommendations'],
    queryFn: async () => {
      const response = await fetch('/api/internships/recommendations', {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch recommendations');
      return response.json();
    },
  });

  // Fetch notifications
  const { data: notifications } = useQuery({
    queryKey: ['/api/notifications'],
    queryFn: async () => {
      const response = await fetch('/api/notifications', {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch notifications');
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-card shadow-lg border-r border-border min-h-screen fixed left-0 top-16 sidebar-transition" data-testid="dashboard-sidebar">
          <div className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-card-foreground">InternMatch</span>
            </div>
          </div>

          <nav className="px-4 pb-4">
            <div className="space-y-2">
              <Button
                variant={activeTab === "overview" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("overview")}
                data-testid="nav-overview"
              >
                <TrendingUp className="w-5 h-5 mr-3" />
                Overview
              </Button>
              <Button
                variant={activeTab === "saved" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("saved")}
                data-testid="nav-saved"
              >
                <Heart className="w-5 h-5 mr-3" />
                Saved Internships
              </Button>
              <Button
                variant={activeTab === "applied" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("applied")}
                data-testid="nav-applied"
              >
                <FileText className="w-5 h-5 mr-3" />
                Applied Internships
              </Button>
              <Button
                variant={activeTab === "chatbot" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("chatbot")}
                data-testid="nav-chatbot"
              >
                <MessageSquare className="w-5 h-5 mr-3" />
                AI Career Guide
              </Button>
              <Button
                variant={activeTab === "notifications" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("notifications")}
                data-testid="nav-notifications"
              >
                <Bell className="w-5 h-5 mr-3" />
                Notifications
                {notifications && notifications.filter((n: any) => !n.isRead).length > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {notifications.filter((n: any) => !n.isRead).length}
                  </Badge>
                )}
              </Button>
              <Button
                variant={activeTab === "help" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("help")}
                data-testid="nav-help"
              >
                <HelpCircle className="w-5 h-5 mr-3" />
                Help Center
              </Button>
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 ml-64">
          {/* Header */}
          <header className="bg-card shadow-sm border-b border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-card-foreground">
                  {activeTab === "overview" && t("dashboard.title")}
                  {activeTab === "saved" && "Saved Internships"}
                  {activeTab === "applied" && "Applied Internships"}
                  {activeTab === "chatbot" && "AI Career Guide"}
                  {activeTab === "notifications" && "Notifications"}
                  {activeTab === "help" && "Help Center"}
                </h1>
                <p className="text-muted-foreground">
                  {t("dashboard.welcome")} {user?.firstName} {user?.lastName}!
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <LanguageToggle />
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary-foreground">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="p-6 overflow-y-auto">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-8" data-testid="dashboard-overview">
                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-6">
                  <Card data-testid="stats-applied">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {t("dashboard.stats.applied")}
                          </p>
                          <p className="text-2xl font-bold text-card-foreground">
                            {stats?.applied || 0}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card data-testid="stats-saved">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {t("dashboard.stats.saved")}
                          </p>
                          <p className="text-2xl font-bold text-card-foreground">
                            {stats?.saved || 0}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                          <Heart className="w-6 h-6 text-secondary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card data-testid="stats-interviews">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {t("dashboard.stats.interviews")}
                          </p>
                          <p className="text-2xl font-bold text-card-foreground">
                            {stats?.interviews || 0}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-accent" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card data-testid="stats-offers">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {t("dashboard.stats.offers")}
                          </p>
                          <p className="text-2xl font-bold text-card-foreground">
                            {stats?.offers || 0}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-yellow-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Applications & Recommendations */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Recent Applications */}
                  <Card data-testid="recent-applications">
                    <CardHeader>
                      <CardTitle>{t("dashboard.recentApplications")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {appliedInternships && appliedInternships.length > 0 ? (
                          appliedInternships.slice(0, 3).map((application: any) => (
                            <div key={application.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                              <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                                  <span className="text-sm font-medium">
                                    {application.internship.company.slice(0, 2).toUpperCase()}
                                  </span>
                                </div>
                                <div>
                                  <h4 className="font-medium text-card-foreground">
                                    {application.internship.title}
                                  </h4>
                                  <p className="text-sm text-muted-foreground">
                                    {application.internship.company}
                                  </p>
                                </div>
                              </div>
                              <Badge variant={
                                application.status === 'pending' ? 'secondary' :
                                application.status === 'interview' ? 'default' :
                                application.status === 'accepted' ? 'default' : 'destructive'
                              }>
                                {application.status}
                              </Badge>
                            </div>
                          ))
                        ) : (
                          <p className="text-muted-foreground text-center py-8">
                            No applications yet. Start applying to internships!
                          </p>
                        )}
                        {appliedInternships && appliedInternships.length > 3 && (
                          <Button
                            variant="ghost"
                            className="w-full"
                            onClick={() => setActiveTab("applied")}
                          >
                            {t("dashboard.viewAll")}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI Recommendations */}
                  <Card data-testid="ai-recommendations">
                    <CardHeader>
                      <CardTitle>{t("dashboard.recommendations")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recommendations && recommendations.length > 0 ? (
                          recommendations.slice(0, 2).map((internship: any) => (
                            <InternshipCard
                              key={internship.id}
                              internship={internship}
                              showMatchScore={true}
                            />
                          ))
                        ) : (
                          <p className="text-muted-foreground text-center py-8">
                            Complete your profile to get AI recommendations!
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Saved Internships Tab */}
            {activeTab === "saved" && (
              <div className="space-y-6" data-testid="saved-internships">
                {savedInternships && savedInternships.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedInternships.map((saved: any) => (
                      <InternshipCard
                        key={saved.id}
                        internship={saved.internship}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No saved internships yet
                    </h3>
                    <p className="text-muted-foreground">
                      Start exploring internships and save the ones you're interested in!
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Applied Internships Tab */}
            {activeTab === "applied" && (
              <div className="space-y-6" data-testid="applied-internships">
                {appliedInternships && appliedInternships.length > 0 ? (
                  <div className="space-y-4">
                    {appliedInternships.map((application: any) => (
                      <Card key={application.id}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                                <span className="text-sm font-medium">
                                  {application.internship.company.slice(0, 2).toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <h4 className="font-medium text-card-foreground">
                                  {application.internship.title}
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                  {application.internship.company}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Applied on {new Date(application.appliedAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <Badge variant={
                              application.status === 'pending' ? 'secondary' :
                              application.status === 'interview' ? 'default' :
                              application.status === 'accepted' ? 'default' : 'destructive'
                            }>
                              {application.status}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No applications yet
                    </h3>
                    <p className="text-muted-foreground">
                      Start applying to internships to track your progress here!
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Chatbot Tab */}
            {activeTab === "chatbot" && (
              <div className="max-w-4xl mx-auto" data-testid="chatbot-section">
                <Chatbot />
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="space-y-4" data-testid="notifications-section">
                {notifications && notifications.length > 0 ? (
                  notifications.map((notification: any) => (
                    <Card key={notification.id} className={!notification.isRead ? "border-primary" : ""}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-card-foreground mb-1">
                              {notification.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {notification.message}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(notification.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          {!notification.isRead && (
                            <Badge variant="secondary">New</Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No notifications
                    </h3>
                    <p className="text-muted-foreground">
                      You'll see notifications about your applications and new opportunities here.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Help Center Tab */}
            {activeTab === "help" && (
              <div className="space-y-6" data-testid="help-section">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Frequently Asked Questions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">How does the AI recommendation system work?</h4>
                        <p className="text-sm text-muted-foreground">
                          Our AI analyzes your profile, skills, and preferences to match you with relevant internships using advanced algorithms.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">How can I improve my recommendation score?</h4>
                        <p className="text-sm text-muted-foreground">
                          Complete your profile thoroughly, update your skills regularly, and engage with the platform actively.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Is the AI career guidance free?</h4>
                        <p className="text-sm text-muted-foreground">
                          Yes, our AI career guidance feature is completely free for all users.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Support</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Need help? Our support team is here to assist you.
                      </p>
                      <div className="space-y-2">
                        <p className="text-sm">
                          <strong>Email:</strong> support@internmatch.com
                        </p>
                        <p className="text-sm">
                          <strong>Response time:</strong> Within 24 hours
                        </p>
                      </div>
                      <Button className="w-full">
                        Contact Support
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
