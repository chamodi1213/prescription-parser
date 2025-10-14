import { useState } from 'react';
import ImageUpload from '../ImageUpload';

export default function ImageUploadExample() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  
  return (
    <ImageUpload 
      onImageSelect={setSelectedImage}
      selectedImage={selectedImage}
    />
  );
}
