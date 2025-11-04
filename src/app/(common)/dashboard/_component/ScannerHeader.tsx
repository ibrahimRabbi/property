import { ScanLine } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import qrCode from '../../../../../public/qr.svg';
import { Html5Qrcode } from 'html5-qrcode';
import QrModal from './QrModal';
import { useAddConnectListMutation } from '@/redux/baseApi';
import { useRouter } from 'next/navigation';

const ScannerHeader = ({ title }: { title: string }) => {

    const [result, setResult] = useState<string>('');
    const [isScanning, setIsScanning] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const qrCodeRegionId = 'qr-reader';
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [addingConnectList] = useAddConnectListMutation()
    const router = useRouter();


    useEffect(() => {
        return () => {
            if (scannerRef.current?.isScanning) {
                scannerRef.current.stop().catch(console.error);
            }
        };
    }, []);


    // Request camera permission - This will open the browser's default popup
    const requestCameraPermission = async (): Promise<boolean> => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });

            stream.getTracks().forEach(track => track.stop());
            return true;
        } catch (err: any) {

            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                setError('Camera permission denied. Please allow camera access from browser settings.');
            } else if (err.name === 'NotFoundError') {
                setError('No camera found.');
            } else {
                setError('Failed to get camera permission.');
            }
            return false;
        }
    };


    const startScanning = async () => {
        try {
            setError('');
            setResult('');
            setIsModalOpen(false);


            const hasPermission = await requestCameraPermission();

            if (!hasPermission) {
                return;
            }


            const devices = await Html5Qrcode.getCameras();
            if (!devices || devices.length === 0) {
                setError('No camera found. Please make sure a camera is connected.');
                return;
            }


            if (scannerRef.current?.isScanning) {
                await scannerRef.current.stop();
            }


            if (!scannerRef.current) {
                scannerRef.current = new Html5Qrcode(qrCodeRegionId);
            }


            await scannerRef.current.start(
                { facingMode: 'environment' },
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0
                },
                async (decodedText) => {
                    try {
                        const parseData = JSON.parse(decodedText)
                        const added = await addingConnectList({ refCode: parseData?.refCode }).unwrap()
                        console.log(added)
                        if (added?.code === 201) {
                            stopScanning()
                            router.push(`/dashboard/connected-list`);
                        }
                    } catch (err: any) {
                        setError(err?.data?.message || 'faild to connect user')
                    }
                },
                (errorMessage) => {

                }
            );

            setIsScanning(true);
        } catch (err: any) {

            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                setError('Camera permission denied. Please allow camera access from browser settings.');
            } else if (err.name === 'NotFoundError') {
                setError('No camera found.');
            } else if (err.name === 'NotReadableError') {
                setError('Camera cannot be used. Check if another application is using the camera.');
            } else if (err.name === 'OverconstrainedError') {
                setError('Camera configuration issue. Try using a different camera.');
            } else if (err.name === 'SecurityError') {
                setError('Security error. Make sure this site is using HTTPS.');
            } else {
                setError('Failed to start camera.');
            }
        }

    };

    // Stop scanning function
    const stopScanning = async () => {
        try {
            if (scannerRef.current?.isScanning) {
                await scannerRef.current.stop();
                setIsScanning(false);
            }
        } catch (err) {
            console.error('Error stopping scanner:', err);
        }
    };


    return (
        <div>
            {/* Header Section */}
            <div className='border-b-4 border-green-500 w-full flex items-center justify-between'>
                <p className='text-green-500 font-medium text-2xl'>{title}</p>
                <div className='flex items-center gap-4 mb-2'>
                    <ScanLine
                        onClick={startScanning}
                        className='size-9 text-gray-600 hover:text-blue-400 cursor-pointer transition-colors' />
                    <Image
                        className='cursor-pointer hover:opacity-80 transition-opacity'
                        onClick={() => setIsModalOpen(true)}
                        src={qrCode}
                        alt='qr'
                    />
                </div>
            </div>

            {/* Scanner Region - This div is required for html5-qrcode */}
            <div id={qrCodeRegionId} className="mt-4 mx-auto max-w-md"></div>


            {isScanning && (
                <div className="mt-4 text-center">
                    <button
                        onClick={stopScanning}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
                    >
                        Stop Scanning
                    </button>
                </div>
            )}

            {/* Error and Result Display */}
            <div className="mt-6 space-y-4">
                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                        <p className="font-semibold mb-1">Error:</p>
                        <p>{error}</p>
                    </div>
                )}

                {/* Success Result */}
                {/* {result && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                        <p className="font-semibold mb-2">✓ Scan successful:</p>
                        <p className="break-all bg-white p-2 rounded">{result?.refCode}</p>
                    </div>
                )} */}
            </div>

            {/* QR Modal */}
            <QrModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
        </div>
    );
};

export default ScannerHeader;