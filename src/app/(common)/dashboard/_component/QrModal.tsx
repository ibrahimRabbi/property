import React, { useEffect, useState } from 'react';
import { Modal } from 'antd';
import QRCode from 'qrcode';
import { useGetMyProfileQuery } from '@/redux/baseApi';

const QrModal = ({isModalOpen, setIsModalOpen}:{isModalOpen:boolean, setIsModalOpen:any}) => {
  const [qrCode, setQrCode] = useState('');
  const [error, setError] = useState('');
  const {data: myProfile} = useGetMyProfileQuery({}); 


  useEffect(() => {
    const generateQR = async () => {
    
      if (!myProfile?.data) {
        console.log('No profile data yet');
        return;
      }

      try {
        const dataString = typeof myProfile.data === 'string' 
          ? myProfile.data 
          : JSON.stringify(myProfile.data);
        
        const url = await QRCode.toDataURL(dataString, {
          width: 300,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF',
          },
        });
        
        setQrCode(url);
        setError('');
      } catch (err) {
        setError('Failed to generate QR code');
        console.error('QR Generation Error:', err);
      }
    };

    generateQR();
  }, [myProfile]);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={null}
      centered
       width={400}
    >
      <div style={{ padding: '20px', textAlign: 'center' }}>
        
        {error && (
          <div style={{ color: 'red', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        {!qrCode && !error && (
          <div>Loading QR Code...</div>
        )}

        {qrCode && (
          <div className='flex items-center justify-center'>
            <img 
              src={qrCode} 
              alt="QR Code" 
              style={{ 
                maxWidth: '100%', 
                border: '1px solid #ddd',
                borderRadius: '8px'
              }}
            />
          </div>
        )}
      </div>
    </Modal>
  );
};

export default QrModal;