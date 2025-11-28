import { useState } from 'react';
import { Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { supabase, Product } from '../lib/supabase';

type CSVUploaderProps = {
  onUploadComplete: () => void;
  categories: Array<{ id: string; name: string }>;
};

export default function CSVUploader({ onUploadComplete, categories }: CSVUploaderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [uploadedCount, setUploadedCount] = useState(0);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setMessage(null);

    try {
      const text = await file.text();
      const lines = text.split('\n');

      if (lines.length < 2) {
        setMessage({ type: 'error', text: 'CSV file must have at least a header row and one data row' });
        setIsLoading(false);
        return;
      }

      const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
      const nameIdx = headers.indexOf('name');
      const codeIdx = headers.indexOf('code');
      const imgIdx = headers.indexOf('img_url');
      const priceIdx = headers.indexOf('price');
      const colourIdx = headers.indexOf('colour');
      const fabricIdx = headers.indexOf('fabric');
      const categoryIdx = headers.indexOf('category');
      const descriptionIdx = headers.indexOf('description');

      if (nameIdx === -1 || imgIdx === -1) {
        setMessage({
          type: 'error',
          text: 'CSV must have "name" and "img_url" columns. Optional: code, price, colour, fabric, category, description',
        });
        setIsLoading(false);
        return;
      }

      const productsToInsert: Partial<Product>[] = [];
      const imagesToInsert: Array<{ product_id?: string; image_url: string; display_order: number }> = [];
      let errorRows: number[] = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        try {
          const values = line.split(',').map((v) => v.trim());

          const name = values[nameIdx];
          const imgUrlsRaw = values[imgIdx];

          if (!name || !imgUrlsRaw) {
            errorRows.push(i + 1);
            continue;
          }

          const categoryName = categoryIdx !== -1 ? values[categoryIdx] : '';
          const category = categories.find(
            (c) => c.name.toLowerCase() === categoryName.toLowerCase()
          );

          const imgUrls = imgUrlsRaw
            .split('|')
            .map((url) => url.trim())
            .filter((url) => url.length > 0);

          const mainImageUrl = imgUrls[0] || '';

          const product = {
            name,
            image_url: mainImageUrl,
            category_id: category?.id || categories[0]?.id || '',
            price: priceIdx !== -1 && values[priceIdx] ? parseFloat(values[priceIdx]) : 0,
            colour: colourIdx !== -1 ? values[colourIdx] : 'Not specified',
            fabric: fabricIdx !== -1 ? values[fabricIdx] : 'Not specified',
            description: descriptionIdx !== -1 ? values[descriptionIdx] : '',
            is_new_arrival: false,
            is_best_seller: false,
            special_offer: null,
          };

          productsToInsert.push(product);

          imgUrls.forEach((url, idx) => {
            imagesToInsert.push({
              image_url: url,
              display_order: idx,
            });
          });
        } catch (err) {
          errorRows.push(i + 1);
        }
      }

      if (productsToInsert.length === 0) {
        setMessage({ type: 'error', text: 'No valid products found in CSV' });
        setIsLoading(false);
        return;
      }

      const { data: insertedProducts, error: productError } = await supabase
        .from('products')
        .insert(productsToInsert)
        .select('id');

      if (productError) {
        setMessage({ type: 'error', text: `Upload failed: ${productError.message}` });
      } else if (insertedProducts && insertedProducts.length > 0) {
        const productIds = insertedProducts.map((p) => p.id);
        let imageIndex = 0;

        const imagesToInsertWithIds = imagesToInsert.map((img) => {
          const productIdIndex = Math.floor(imageIndex / imagesToInsert.length * productIds.length);
          const productId = productIds[Math.min(productIdIndex, productIds.length - 1)];

          let currentProductImages = 0;
          let currentImageIdx = imageIndex;
          for (let j = 0; j < productsToInsert.length; j++) {
            const urlCount = (lines[j + 1]?.split(',')?.[imgIdx] || '')
              .split('|')
              .filter((u: string) => u.trim().length > 0).length;
            if (currentImageIdx < currentProductImages + urlCount) {
              return {
                product_id: productIds[j],
                image_url: img.image_url,
                display_order: currentImageIdx - currentProductImages,
              };
            }
            currentProductImages += urlCount;
          }

          imageIndex++;
          return {
            product_id: productIds[0],
            image_url: img.image_url,
            display_order: 0,
          };
        });

        if (imagesToInsertWithIds.length > 0) {
          await supabase.from('product_images').insert(imagesToInsertWithIds);
        }

        setUploadedCount(productsToInsert.length);
        setMessage({
          type: 'success',
          text: `Successfully uploaded ${productsToInsert.length} products with ${imagesToInsert.length} total images${
            errorRows.length > 0 ? `. Skipped ${errorRows.length} invalid rows` : ''
          }`,
        });
        onUploadComplete();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to process file. Please check the format.' });
    } finally {
      setIsLoading(false);
      if (e.target) e.target.value = '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Bulk Upload Sarees from CSV</h3>
        <p className="text-sm text-gray-600 mb-4">
          Upload an Excel file saved as CSV with columns: <span className="font-mono font-semibold">name, img_url</span>
          <br />
          Optional columns: code, price, colour, fabric, category, description
          <br />
          <span className="text-amber-700 font-semibold">For multiple images per saree, separate URLs with | (pipe)</span>
        </p>

        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <p className="text-xs text-gray-600 mb-2">CSV Format Example (with multiple images):</p>
          <div className="text-xs font-mono bg-white p-2 rounded border border-gray-200 overflow-x-auto space-y-1">
            <div>name,img_url,price,colour,fabric,category,description</div>
            <div>Silk Saree Red,https://example.com/image1.jpg|https://example.com/image1b.jpg|https://example.com/image1c.jpg,5000,Red,Silk,Sarees,Beautiful red silk</div>
            <div>Cotton Saree Blue,https://example.com/image2.jpg|https://example.com/image2b.jpg,2500,Blue,Cotton,Sarees,Comfortable cotton</div>
            <div>Blouse Pattern,https://example.com/image3.jpg,1500,Gold,Silk,Blouses,Gold embroidered</div>
          </div>
          <p className="text-xs text-gray-600 mt-2">Use | to separate multiple image URLs for one product. First image is the main one.</p>
        </div>

        <label className="flex items-center justify-center w-full">
          <div
            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              isLoading
                ? 'bg-gray-50 border-gray-300'
                : 'bg-blue-50 border-blue-300 hover:bg-blue-100'
            }`}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="h-8 w-8 text-blue-600 mb-2" />
              <p className="text-sm text-gray-700">
                {isLoading ? 'Processing...' : 'Click to upload CSV file'}
              </p>
              <p className="text-xs text-gray-500">Excel file saved as CSV</p>
            </div>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              disabled={isLoading}
              className="hidden"
            />
          </div>
        </label>
      </div>

      {message && (
        <div
          className={`flex items-start space-x-3 p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
          )}
          <p
            className={`text-sm ${
              message.type === 'success' ? 'text-green-800' : 'text-red-800'
            }`}
          >
            {message.text}
          </p>
        </div>
      )}
    </div>
  );
}
