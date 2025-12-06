import { useQuery } from '@tanstack/react-query';
import { trendsApi } from '@/services/api/mock'; // Ensure this exports trendsApi correctly
import GlassCard from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flame, TrendingUp, Share2, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';

const TrendsPage = () => {
    const { data: trends, isLoading } = useQuery({
        queryKey: ['trends'],
        queryFn: trendsApi.getAll,
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight">Trend Discovery</h1>
                    <p className="text-lg text-muted-foreground mt-2">Real-time insights into what's gaining traction.</p>
                </div>
                <Button size="lg" className="text-base">
                    <Flame className="w-5 h-5 mr-2" />
                    Explore Hot Trends
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {isLoading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-64 rounded-2xl w-full" />
                    ))
                ) : trends?.map((trend, i) => (
                    <motion.div
                        key={trend.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <GlassCard className="h-full flex flex-col justify-between group cursor-pointer hover:border-primary/50 hover:bg-white/10 transition-all duration-300">
                            <div>
                                <div className="flex justify-between items-start mb-6">
                                    <div className="space-y-2">
                                        <Badge variant="outline" className="px-3 py-1 text-sm">{trend.category}</Badge>
                                        <h3 className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
                                            {trend.hashtag}
                                        </h3>
                                    </div>
                                    <div className="flex flex-col items-end text-green-500 font-bold">
                                        <span className="flex items-center text-lg">
                                            <TrendingUp className="w-5 h-5 mr-1" />
                                            {trend.growth}
                                        </span>
                                        <span className="text-sm text-muted-foreground font-normal">this week</span>
                                    </div>
                                </div>
                                <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                                    {trend.description}
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                <span className="text-base font-semibold">{trend.posts} posts</span>
                                <div className="flex gap-3">
                                    <Button size="icon" variant="ghost" className="h-10 w-10 rounded-full hover:bg-white/10">
                                        <Heart className="w-5 h-5" />
                                    </Button>
                                    <Button size="icon" variant="ghost" className="h-10 w-10 rounded-full hover:bg-white/10">
                                        <Share2 className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
export default TrendsPage;
