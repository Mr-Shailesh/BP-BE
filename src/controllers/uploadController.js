const cloudinary = require("../config/cloudinary");

// Upload multiple images to Cloudinary
const uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    const uploadPromises = req.files.map((file) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "book-management-uploads",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );
        stream.end(file.buffer);
      });
    });

    const uploadedFiles = await Promise.all(uploadPromises);

    const formattedResults = uploadedFiles.map((file) => ({
      filename: file.public_id,
      originalName: file.original_filename,
      mimetype: file.resource_type,
      size: file.bytes,
      url: file.secure_url,
      cloudinaryId: file.public_id,
      uploadedAt: new Date(file.created_at),
    }));

    res.status(200).json({
      success: true,
      message: `${formattedResults.length} image(s) uploaded successfully to Cloudinary`,
      count: formattedResults.length,
      data: formattedResults,
    });
  } catch (error) {
    next(error);
  }
};

// Get all uploaded images from Cloudinary
const getUploadedImages = async (req, res, next) => {
  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "book-management-uploads",
      max_results: 500,
    });

    const imageFiles = result.resources.map((file) => ({
      filename: file.public_id,
      url: file.secure_url,
      size: file.bytes,
      uploadedAt: file.created_at,
    }));

    res.status(200).json({
      success: true,
      message: "Images retrieved successfully",
      count: imageFiles.length,
      data: imageFiles,
    });
  } catch (error) {
    next(error);
  }
};

// Delete an image from Cloudinary
const deleteImage = async (req, res, next) => {
  try {
    const { publicId } = req.params;

    if (!publicId) {
      return res.status(400).json({
        success: false,
        message: "Public ID is required",
      });
    }

    const result = await cloudinary.uploader.destroy(publicId);

    if (result.result === "ok") {
      res.status(200).json({
        success: true,
        message: "Image deleted successfully from Cloudinary",
        deletedFile: publicId,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Image not found or already deleted",
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadImages,
  getUploadedImages,
  deleteImage,
};
