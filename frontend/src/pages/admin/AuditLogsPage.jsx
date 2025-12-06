import { useQuery } from '@tanstack/react-query';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import GlassCard from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/badge';

// Mock API for Audit Logs (in real app, move to api service)
const fetchAuditLogs = async () => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return [
        { id: 1, action: "LOGIN", user: "admin@example.com", ip: "192.168.1.1", timestamp: "2023-10-27 10:30 AM" },
        { id: 2, action: "UPDATE_PROFILE", user: "john@example.com", ip: "192.168.1.45", timestamp: "2023-10-27 11:15 AM" },
        { id: 3, action: "DELETE_USER", user: "admin@example.com", ip: "192.168.1.1", timestamp: "2023-10-27 02:20 PM" },
        { id: 4, action: "EXPORT_DATA", user: "jane@example.com", ip: "10.0.0.5", timestamp: "2023-10-28 09:00 AM" },
    ];
};

const AuditLogsPage = () => {
    const { data: logs, isLoading } = useQuery({
        queryKey: ['auditLogs'],
        queryFn: fetchAuditLogs
    });

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
            <GlassCard>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Action</TableHead>
                            <TableHead>IP Address</TableHead>
                            <TableHead className="text-right">Timestamp</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">Loading logs...</TableCell>
                            </TableRow>
                        ) : logs?.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="font-medium">{log.user}</TableCell>
                                <TableCell><Badge variant="outline">{log.action}</Badge></TableCell>
                                <TableCell>{log.ip}</TableCell>
                                <TableCell className="text-right">{log.timestamp}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </GlassCard>
        </div>
    );
};

export default AuditLogsPage;
