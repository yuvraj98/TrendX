import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/services/api/mock';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, TrendingUp, DollarSign, Activity } from 'lucide-react';

const OverviewPage = () => {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['dashboardStats'],
        queryFn: dashboardApi.getStats,
    });

    const cards = [
        {
            title: 'Total Users',
            value: stats?.totalUsers,
            icon: Users,
            description: '+180 from last month',
        },
        {
            title: 'Active Trends',
            value: stats?.activeTrends,
            icon: TrendingUp,
            description: '+12% since last week',
        },
        {
            title: 'Est. Revenue',
            value: stats?.revenue ? `$${stats.revenue.toLocaleString()}` : null,
            icon: DollarSign,
            description: '+20.1% from last month',
        },
        {
            title: 'Engagement Rate',
            value: stats?.engagementRate ? `${stats.engagementRate}%` : null,
            icon: Activity,
            description: '+4% since last hour',
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {cards.map((card, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {card.title}
                            </CardTitle>
                            <card.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <Skeleton className="h-8 w-24 mb-1" />
                            ) : (
                                <div className="text-2xl font-bold">{card.value}</div>
                            )}
                            <p className="text-xs text-muted-foreground">
                                {card.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Revenue</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                            Chart Placeholder (Using Recharts)
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Activities</CardTitle>
                        <CardContent>
                            <div className="space-y-4 pt-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center">
                                        <span className="relative flex h-2 w-2 mr-4">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                                        </span>
                                        <div className="ml-4 space-y-1">
                                            <p className="text-sm font-medium leading-none">New trend detected</p>
                                            <p className="text-sm text-muted-foreground">#winter_fashion is spiking</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </CardHeader>
                </Card>
            </div>
        </div>
    );
};

export default OverviewPage;
