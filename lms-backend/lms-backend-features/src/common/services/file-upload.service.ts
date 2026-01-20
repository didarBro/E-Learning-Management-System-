import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { promisify } from 'util';

const mkdir = promisify(fs.mkdir);
const writeFile = promisify(fs.writeFile);
const unlink = promisify(fs.unlink);

@Injectable()
export class FileUploadService {
  private readonly uploadsDir = path.join(process.cwd(), 'uploads');

  constructor() {
    // Ensure uploads directory exists
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }
  }

  /**
   * Upload a video file
   */
  async uploadVideo(file: Express.Multer.File, subPath: string): Promise<string> {
    const uploadPath = path.join(this.uploadsDir, subPath);
    
    // Ensure directory exists
    if (!fs.existsSync(uploadPath)) {
      await mkdir(uploadPath, { recursive: true });
    }

    const filename = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadPath, filename);
    
    await writeFile(filePath, file.buffer);
    
    return `/uploads/${subPath}/${filename}`;
  }

  /**
   * Upload a general file
   */
  async uploadFile(file: Express.Multer.File, subPath: string): Promise<string> {
    const uploadPath = path.join(this.uploadsDir, subPath);
    
    // Ensure directory exists
    if (!fs.existsSync(uploadPath)) {
      await mkdir(uploadPath, { recursive: true });
    }

    const filename = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadPath, filename);
    
    await writeFile(filePath, file.buffer);
    
    return `/uploads/${subPath}/${filename}`;
  }

  /**
   * Delete a file by URL
   */
  async deleteFile(fileUrl: string): Promise<void> {
    try {
      // Remove /uploads prefix to get relative path
      const relativePath = fileUrl.replace(/^\/uploads\//, '');
      const filePath = path.join(this.uploadsDir, relativePath);
      
      if (fs.existsSync(filePath)) {
        await unlink(filePath);
      }
    } catch (error) {
      // Log error but don't throw - file might already be deleted
      console.error(`Error deleting file ${fileUrl}:`, error);
    }
  }
}

