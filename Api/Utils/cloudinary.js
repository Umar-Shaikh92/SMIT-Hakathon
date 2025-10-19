import { v2 as cloudinary } from 'cloudinary';
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export async function uploadFile(localPath, folder = 'healthmate_reports') {
  const res = await cloudinary.uploader.upload(localPath, { folder, resource_type: "auto" });
  return res;
}

export default { cloudinary };
