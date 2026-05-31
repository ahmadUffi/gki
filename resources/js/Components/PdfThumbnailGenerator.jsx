import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';

// Set worker path
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export default function PdfThumbnailGenerator({ pdfFile, onThumbnailGenerated }) {
    const canvasRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!pdfFile) return;

        const generateThumbnail = async () => {
            setLoading(true);
            setError(null);

            try {
                // Read PDF file
                const fileReader = new FileReader();
                
                fileReader.onload = async function() {
                    try {
                        const typedArray = new Uint8Array(this.result);
                        
                        // Load PDF document
                        const pdf = await pdfjsLib.getDocument(typedArray).promise;
                        
                        // Get first page
                        const page = await pdf.getPage(1);
                        
                        // Set canvas size
                        const viewport = page.getViewport({ scale: 1.5 });
                        const canvas = canvasRef.current;
                        const context = canvas.getContext('2d');
                        
                        canvas.height = viewport.height;
                        canvas.width = viewport.width;
                        
                        // Render PDF page to canvas
                        const renderContext = {
                            canvasContext: context,
                            viewport: viewport
                        };
                        
                        await page.render(renderContext).promise;
                        
                        // Convert canvas to blob
                        canvas.toBlob((blob) => {
                            if (blob && onThumbnailGenerated) {
                                // Create File object from blob
                                const file = new File([blob], 'thumbnail.jpg', { type: 'image/jpeg' });
                                onThumbnailGenerated(file);
                            }
                            setLoading(false);
                        }, 'image/jpeg', 0.9);
                        
                    } catch (err) {
                        console.error('Error rendering PDF:', err);
                        setError('Gagal membuat thumbnail dari PDF');
                        setLoading(false);
                    }
                };
                
                fileReader.onerror = function() {
                    setError('Gagal membaca file PDF');
                    setLoading(false);
                };
                
                fileReader.readAsArrayBuffer(pdfFile);
                
            } catch (err) {
                console.error('Error generating thumbnail:', err);
                setError('Gagal membuat thumbnail');
                setLoading(false);
            }
        };

        generateThumbnail();
    }, [pdfFile, onThumbnailGenerated]);

    return (
        <div>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            {loading && (
                <div className="text-sm text-gray-600">
                    <i className="ri-loader-4-line animate-spin me-2"></i>
                    Membuat thumbnail dari PDF...
                </div>
            )}
            {error && (
                <div className="text-sm text-red-600">
                    <i className="ri-error-warning-line me-2"></i>
                    {error}
                </div>
            )}
        </div>
    );
}
