import { useState } from 'react';
import { Upload, X, Download, Eye } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    FileUpload,
    FileUploadDropzone,
    FileUploadItem,
    FileUploadItemDelete,
    FileUploadItemMetadata,
    FileUploadItemPreview,
    FileUploadList,
    FileUploadTrigger,
} from '@/components/ui/file-upload';
import { api } from '@/api/axios';
import { useNavigate } from 'react-router-dom';

export default function NewTrip() {
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleDownload = (file: File) => {
        const url = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handlePreview = (file: File) => {
        const url = URL.createObjectURL(file);
        window.open(url, '_blank');
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        try {
            e.preventDefault();
            setError(null);
            const formData = new FormData();
            files.forEach((file) => {
                formData.append('files', file);
            });

            setLoading(true);
            await api.post('/trip/trip', formData);
            navigate('/mytrips');
        } catch (error) {
            console.error(error);
            setError(error instanceof Error ? error.message : String(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen ">
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <FileUpload
                    maxFiles={5}
                    maxSize={10 * 1024 * 1024}
                    className="w-full max-w-md"
                    value={files}
                    onValueChange={setFiles}
                    multiple
                >
                    <FileUploadDropzone>
                        <div className="flex flex-col items-center gap-1 text-center">
                            <div className="flex items-center justify-center rounded-full border p-2.5">
                                <Upload className="size-6 text-muted-foreground" />
                            </div>
                            <p className="text-sm font-medium">Upload files</p>
                            {error ? (
                                <p className="text-xs text-red-500">{error}</p>
                            ) : (
                                <p className="text-xs text-muted-foreground">
                                    With download and preview actions
                                </p>
                            )}
                        </div>
                        <FileUploadTrigger
                            render={<Button variant="outline" size="sm" className="mt-2" />}
                        >
                            Browse files
                        </FileUploadTrigger>
                    </FileUploadDropzone>
                    <FileUploadList>
                        {files.map((file, index) => (
                            <FileUploadItem key={index} value={file}>
                                <FileUploadItemPreview />
                                <FileUploadItemMetadata />
                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-7"
                                        onClick={() => handlePreview(file)}
                                    >
                                        <Eye className="size-4" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-7"
                                        onClick={() => handleDownload(file)}
                                    >
                                        <Download className="size-4" />
                                    </Button>
                                    <FileUploadItemDelete
                                        render={
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="size-7"
                                            />
                                        }
                                    >
                                        <X className="size-4" />
                                    </FileUploadItemDelete>
                                </div>
                            </FileUploadItem>
                        ))}
                    </FileUploadList>
                </FileUpload>
                <Button type="submit" disabled={loading} className="w-full mt-4">
                    {loading ? 'Uploading...' : 'Submit'}
                </Button>
            </form>
        </div>
    );
}
