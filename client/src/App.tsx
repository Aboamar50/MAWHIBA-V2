import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import {
  AccountPage,
  AdvertisingPage,
  ClubDetailPage,
  ClubsPage,
  CompetitionDetailPage,
  CompetitionsPage,
  CommunityPage,
  DirectoryPage,
  GalleryPage,
  Home,
  LoginPage,
  MatchesPage,
  MembershipPage,
  NewsDetailPage,
  NewsPage,
  NotFoundPage,
  PlayerDetailPage,
  PlayersPage,
  StandingsPage,
  StatisticsPage,
  StorePage,
  TeamDetailPage,
  TeamsPage,
} from "./pages/MawhibaPages";
import { Route, Switch } from "wouter";

function Router() {
  return <Switch>
    <Route path="/" component={Home} />
    <Route path="/news" component={NewsPage} />
    <Route path="/news/:id" component={NewsDetailPage} />
    <Route path="/clubs" component={ClubsPage} />
    <Route path="/clubs/:id" component={ClubDetailPage} />
    <Route path="/teams" component={TeamsPage} />
    <Route path="/teams/:id" component={TeamDetailPage} />
    <Route path="/players" component={PlayersPage} />
    <Route path="/players/:id" component={PlayerDetailPage} />
    <Route path="/competitions" component={CompetitionsPage} />
    <Route path="/competitions/:id" component={CompetitionDetailPage} />
    <Route path="/matches" component={MatchesPage} />
    <Route path="/standings" component={StandingsPage} />
    <Route path="/statistics" component={StatisticsPage} />
    <Route path="/community" component={CommunityPage} />
    <Route path="/directory" component={DirectoryPage} />
    <Route path="/membership" component={MembershipPage} />
    <Route path="/store" component={StorePage} />
    <Route path="/advertising" component={AdvertisingPage} />
    <Route path="/account" component={AccountPage} />
    <Route path="/login" component={() => <LoginPage />} />
    <Route path="/register" component={() => <LoginPage register />} />
    <Route path="/gallery" component={GalleryPage} />
    <Route path="/404" component={NotFoundPage} />
    <Route component={NotFoundPage} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary>
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </ThemeProvider>
  </ErrorBoundary>;
}
