
interface GenerativePart {
    inlineData: {
        data: string;
        mimeType: string;
    };
}

// Converts a File object to a GoogleGenerativeAI.Part object.
export const fileToGenerativePart = async (file: File): Promise<GenerativePart> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        } else {
            // This case should ideally not happen for readAsDataURL
            resolve('');
        }
    };
    reader.readAsDataURL(file);
  });
  
  const base64EncodedData = await base64EncodedDataPromise;

  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};
