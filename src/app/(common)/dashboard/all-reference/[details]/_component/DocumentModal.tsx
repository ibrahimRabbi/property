import { Image, Modal } from 'antd';

const DocumentModal = ({
  data,
  isModalOpen,
  setIsModalOpen
}: {
  data: any;
  isModalOpen: boolean;
  setIsModalOpen: any;
}) => {
  

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      open={isModalOpen}
      onCancel={handleCancel}
      footer={null}
      width="90%"
      style={{ 
        maxWidth: '1200px',
        paddingBottom: 0,
        top: 20
      }}
      styles={{
        body: { 
          maxHeight: 'calc(90vh - 110px)', 
          overflow: 'auto',
          padding: '16px'
        }
      }}
    >
      <div>
        {data?.data?.documents && data.data.documents.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4'>  
            {data.data.documents.map((doc: any, index: number) => (
              <div key={index} className='flex justify-center'>
                <Image 
                  style={{
                    border: '2px solid #d6d2d2', 
                    objectFit: 'cover',
                    borderRadius: '4px'
                  }} 
                  width="100%"
                  height={250}
                  src={doc}
                  alt={`Document ${index + 1}`}
                 
                />
              </div>
            ))}
          </div>
        ) : (
          <p className='text-center text-gray-500'>No documents available</p>
        )}
      </div>
    </Modal>
  );
};

export default DocumentModal;