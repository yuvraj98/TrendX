import { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { UploadCloud, File, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const FileUploadPage = () => {
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState([]);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = (newFiles) => {
        const fileArray = Array.from(newFiles).map(file => ({
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
            type: file.type
        }));
        setFiles(prev => [...prev, ...fileArray]);
    };

    const removeFile = (fileName) => {
        setFiles(files.filter(f => f.name !== fileName));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Upload Media</h1>

            <GlassCard>
                <div
                    className={cn(
                        "h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-4 transition-colors",
                        dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25"
                    )}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <UploadCloud className="h-10 w-10 text-muted-foreground mb-4" />
                    <p className="text-lg font-medium">Drag & drop your files here</p>
                    <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                    <input
                        type="file"
                        multiple
                        className="hidden"
                        id="file-upload"
                        onChange={handleChange}
                    />
                    <label htmlFor="file-upload">
                        <Button variant="secondary" asChild className="cursor-pointer">
                            <span>Browse Files</span>
                        </Button>
                    </label>
                </div>
            </GlassCard>

            {files.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Queue</h2>
                    {files.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-card border rounded-lg">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-primary/10 rounded-full">
                                    <File className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">{file.name}</p>
                                    <p className="text-xs text-muted-foreground">{file.size}</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => removeFile(file.name)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                    <div className="flex justify-end">
                        <Button size="lg">Upload {files.length} Files</Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FileUploadPage;
