import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare, Clock, TrendingUp } from 'lucide-react';

const DashboardHome = () => {
  const { user } = useAuth();

  const stats = [
    { title: 'Total Tasks', value: '12', icon: CheckSquare, change: '+2 this week' },
    { title: 'Completed', value: '8', icon: TrendingUp, change: '66% completion rate' },
    { title: 'In Progress', value: '4', icon: Clock, change: 'Active now' },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground mt-2">Here's what's happening with your tasks today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Get started with common tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border p-4 hover:bg-accent/50 transition-colors cursor-pointer">
              <h3 className="font-semibold mb-2">Create New Task</h3>
              <p className="text-sm text-muted-foreground">Add a new task to your list</p>
            </div>
            <div className="rounded-lg border p-4 hover:bg-accent/50 transition-colors cursor-pointer">
              <h3 className="font-semibold mb-2">View All Tasks</h3>
              <p className="text-sm text-muted-foreground">See your complete task list</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardHome;
