import dotenv from 'dotenv';
import { SOCKET_EVENTS, SocketResponseData } from 'shared';
import { io } from 'socket.io-client';

import { BackendService } from '../../../application-layer/services/BackendService.port';

const { SEND_MESSAGE } = SOCKET_EVENTS;

dotenv.config();

export class ApplicationBackendService implements BackendService {
  private serverUrl: string;
  private socket: ReturnType<typeof io> | null = null;

  constructor(url: string) {
    this.serverUrl = url;
  }

  async sendMessage(
    senderId: string,
    conversationId: string,
    message: string,
  ): Promise<SocketResponseData<string>> {
    await this.connectWebSocket();

    const request = {
      senderId,
      conversationId,
      content: message,
    };

    const response: SocketResponseData<string> = await this.socket?.emitWithAck(
      SEND_MESSAGE,
      request,
    );

    return response;
  }

  private connectWebSocket(): Promise<void> {
    if (this.socket?.connected) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      this.socket = io(this.serverUrl);

      this.socket.on('connect', () => {
        console.log('Connected to backend via WebSocket');
        resolve();
      });

      this.socket.on('disconnect', () => {
        console.log('Disconnected from backend WebSocket');
        this.socket = null;
      });

      this.socket.on('connect_error', (error) => {
        console.error('WebSocket connection error:', error);
        this.socket = null;
        reject(error);
      });
    });
  }
}
