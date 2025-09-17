import axios, { AxiosInstance, AxiosResponse } from 'axios';
import figmaConfig from '../../config/figmaConfig';

// Define types for Figma API responses
export interface FigmaFile {
  id: string;
  name: string;
  thumbnailUrl: string;
  lastModified: string;
}

export interface FigmaNode {
  id: string;
  name: string;
  type: string;
  children?: FigmaNode[];
}

export interface FigmaComponent {
  key: string;
  name: string;
  description: string;
  thumbnailUrl: string;
}

export interface FigmaComment {
  id: string;
  message: string;
  author: {
    id: string;
    handle: string;
    photoUrl: string;
  };
  createdAt: string;
  resolvedAt?: string;
}

class FigmaApiService {
  private api: AxiosInstance;
  private token: string;
  private fileId: string;

  constructor() {
    this.token = figmaConfig.token;
    this.fileId = figmaConfig.fileId;
    
    this.api = axios.create({
      baseURL: figmaConfig.baseUrl,
      headers: {
        'X-Figma-Token': this.token,
      },
    });
  }

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return figmaConfig.isValid();
  }

  /**
   * Get configuration validation errors
   */
  getValidationErrors(): string[] {
    return figmaConfig.getValidationErrors();
  }

  /**
   * Get file information
   */
  async getFile(fileId?: string): Promise<AxiosResponse<any>> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const response = await this.api.get(`/files/${targetFileId}`);
      return response;
    } catch (error) {
      throw new Error(`Failed to fetch file: ${error}`);
    }
  }

  /**
   * Get file nodes
   */
  async getFileNodes(nodeIds: string[], fileId?: string): Promise<AxiosResponse<any>> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const ids = nodeIds.join(',');
      const response = await this.api.get(`/files/${targetFileId}/nodes?ids=${ids}`);
      return response;
    } catch (error) {
      throw new Error(`Failed to fetch file nodes: ${error}`);
    }
  }

  /**
   * Get components from a file
   */
  async getComponents(fileId?: string): Promise<FigmaComponent[]> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const response = await this.api.get(`/files/${targetFileId}/components`);
      return Object.values(response.data.meta?.components || {});
    } catch (error) {
      throw new Error(`Failed to fetch components: ${error}`);
    }
  }

  /**
   * Get comments for a file
   */
  async getComments(fileId?: string): Promise<FigmaComment[]> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const response = await this.api.get(`/files/${targetFileId}/comments`);
      return response.data.comments || [];
    } catch (error) {
      throw new Error(`Failed to fetch comments: ${error}`);
    }
  }

  /**
   * Post a comment on a file
   */
  async postComment(message: string, nodeId?: string, fileId?: string): Promise<AxiosResponse<any>> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const data: any = { message };
      if (nodeId) {
        data.annotation = { nodeId };
      }
      
      const response = await this.api.post(`/files/${targetFileId}/comments`, data);
      return response;
    } catch (error) {
      throw new Error(`Failed to post comment: ${error}`);
    }
  }

  /**
   * Resolve a comment
   */
  async resolveComment(commentId: string, fileId?: string): Promise<AxiosResponse<any>> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const response = await this.api.put(`/files/${targetFileId}/comments/${commentId}`, {
        resolved: true,
      });
      return response;
    } catch (error) {
      throw new Error(`Failed to resolve comment: ${error}`);
    }
  }

  /**
   * Export nodes as images
   */
  async exportNodes(nodeIds: string[], format: string = 'png', fileId?: string): Promise<AxiosResponse<any>> {
    try {
      if (!this.isConfigured()) {
        throw new Error(`Figma API not properly configured. Errors: ${this.getValidationErrors().join(', ')}`);
      }
      
      const targetFileId = fileId || this.fileId;
      const ids = nodeIds.join(',');
      const response = await this.api.get(`/images/${targetFileId}?ids=${ids}&format=${format}`);
      return response;
    } catch (error) {
      throw new Error(`Failed to export nodes: ${error}`);
    }
  }
}

export default new FigmaApiService();