import { ApplicationBackendService } from '../ApplicationBackendService';

describe('ApplicationBackendService', () => {
  let backendService: ApplicationBackendService;
  const mockServerUrl = 'http://localhost:4444';

  beforeEach(() => {
    backendService = new ApplicationBackendService(mockServerUrl);
  });

  describe('Messages', () => {
    it('should return socket response data', async () => {
      const response = await backendService.sendMessage(
        'senderId',
        'conversationId',
        'Hello, World!',
      );

      expect(response).toHaveProperty('status');
      expect(response).toHaveProperty('data');
    });
  });
});
