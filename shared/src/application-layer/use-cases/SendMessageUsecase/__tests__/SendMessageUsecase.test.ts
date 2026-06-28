import { TestBackendService } from '../../../../infra/services/TestBackendService';
import { SendMessageUsecase, SendMessageUsecaseRequest } from '../SendMessageUsecase';

describe('SendMessageUsecase', () => {
  let backendService: TestBackendService;
  let usecase: SendMessageUsecase;

  let validRequest: SendMessageUsecaseRequest;

  beforeEach(async () => {
    backendService = new TestBackendService();
    usecase = new SendMessageUsecase(backendService);

    validRequest = {
      senderId: 'user-123',
      conversationId: 'conversation-456',
      message: 'Hello, this is a test message!',
    };
  });

  describe('Execution', () => {
    it('should return status and data', async () => {
      const result = await usecase.execute(validRequest);

      expect(result).toHaveProperty('status');
      expect(result).toHaveProperty('data');
    });
  });

  // describe('Side effects', () => {
  // });

  // describe('Errors', () => {
  // });
});
