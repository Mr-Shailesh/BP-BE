# Image Upload API - Cloudinary Integration

## Overview

The image upload API now uses **Cloudinary** for cloud-based image storage. All uploaded images are securely stored on Cloudinary and accessible via secure URLs.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Cloudinary Credentials

1. Sign up at [Cloudinary](https://cloudinary.com)
2. Go to your Dashboard
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret

### 3. Configure Environment Variables

Update your `.env` file with:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## API Endpoints

### Upload Images

**POST** `/api/upload`

Upload multiple images to Cloudinary.

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Field name: `images` (array, max 10 files)
- Max file size: 5MB per image
- Allowed formats: JPEG, PNG, GIF, WebP

**cURL Example:**

```bash
curl -X POST http://localhost:5000/api/upload \
  -F "images=@image1.jpg" \
  -F "images=@image2.png" \
  -F "images=@image3.webp"
```

**Response:**

```json
{
  "success": true,
  "message": "3 image(s) uploaded successfully to Cloudinary",
  "count": 3,
  "data": [
    {
      "filename": "book-management-uploads/abc123def456",
      "originalName": "book-cover.jpg",
      "mimetype": "image",
      "size": 245600,
      "url": "https://res.cloudinary.com/your-cloud/image/upload/v1707202000/book-management-uploads/abc123def456.jpg",
      "cloudinaryId": "book-management-uploads/abc123def456",
      "uploadedAt": "2026-02-05T10:30:00.000Z"
    }
  ]
}
```

---

### Get All Uploaded Images

**GET** `/api/upload`

Retrieve all images uploaded to the `book-management-uploads` folder on Cloudinary.

**Request:**

- Method: GET

**Response:**

```json
{
  "success": true,
  "message": "Images retrieved successfully",
  "count": 5,
  "data": [
    {
      "filename": "book-management-uploads/abc123",
      "url": "https://res.cloudinary.com/your-cloud/image/upload/v1707202000/book-management-uploads/abc123.jpg",
      "size": 245600,
      "uploadedAt": "2026-02-05T10:30:00.000Z"
    }
  ]
}
```

---

### Delete an Image

**DELETE** `/api/upload/:publicId`

Remove an image from Cloudinary.

**Request:**

- Method: DELETE
- Parameter: `publicId` (Cloudinary public ID, e.g., `book-management-uploads/abc123def456`)

**cURL Example:**

```bash
curl -X DELETE http://localhost:5000/api/upload/book-management-uploads/abc123def456
```

**Response:**

```json
{
  "success": true,
  "message": "Image deleted successfully from Cloudinary",
  "deletedFile": "book-management-uploads/abc123def456"
}
```

---

## Features

✅ **Cloud Storage** - All images stored on Cloudinary (no local storage)  
✅ **Secure URLs** - HTTPS URLs for all uploaded images  
✅ **Automatic Optimization** - Cloudinary auto-optimizes images  
✅ **Folder Organization** - All uploads in `book-management-uploads` folder  
✅ **Batch Upload** - Upload up to 10 images at once  
✅ **File Validation** - Only image formats allowed  
✅ **Size Limits** - 5MB max per image

## Error Handling

**No files uploaded:**

```json
{
  "success": false,
  "message": "No files uploaded"
}
```

**Invalid file format:**

```json
{
  "success": false,
  "message": "Only image files are allowed (jpeg, png, gif, webp)"
}
```

**Image not found (delete):**

```json
{
  "success": false,
  "message": "Image not found or already deleted"
}
```

## Integration with Books API

You can store image URLs in your Book model:

```javascript
const bookSchema = new mongoose.Schema({
  // ... other fields
  coverImage: String, // Store Cloudinary URL here
});
```

Then when creating a book with an image:

```bash
# Step 1: Upload image
curl -X POST http://localhost:5000/api/upload \
  -F "images=@cover.jpg"

# Step 2: Use the URL in book creation
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Book Title",
    "author": "Author Name",
    "description": "Description",
    "publishDate": "2026-02-14",
    "publisherName": "Publisher",
    "coverImage": "https://res.cloudinary.com/.../cover.jpg"
  }'
```
