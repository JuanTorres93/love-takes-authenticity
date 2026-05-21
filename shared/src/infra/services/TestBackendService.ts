import { ApplicationBackendService } from './ApplicationBackendService/ApplicationBackendService';

export class TestBackendService extends ApplicationBackendService {
  constructor() {
    super('http://localhost:4444');
  }
}
