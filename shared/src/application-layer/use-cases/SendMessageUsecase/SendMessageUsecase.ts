import { SocketResponseData } from 'shared';

import { BackendService } from '../../services/BackendService.port';

export type SendMessageUsecaseRequest = {
  senderId: string;
  conversationId: string;
  message: string;
};

export class SendMessageUsecase {
  constructor(private backendService: BackendService) {}

  async execute(request: SendMessageUsecaseRequest): Promise<SocketResponseData<string>> {
    const result = await this.backendService.sendMessage(
      request.senderId,
      request.conversationId,
      request.message,
    );

    return result;
  }
}
