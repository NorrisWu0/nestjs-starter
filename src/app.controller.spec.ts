import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

const mockAppService = {
  getStatus: jest.fn().mockReturnValue('Service is running at 3000 in test environment'),
  checkReadiness: jest.fn().mockResolvedValue({ status: 'ok', database: 'ok' }),
};

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: AppService, useValue: mockAppService }],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getStatus', () => {
    it('should return a status string from AppService', () => {
      expect(appController.getStatus()).toBe(
        'Service is running at 3000 in test environment',
      );
      expect(mockAppService.getStatus).toHaveBeenCalled();
    });
  });

  describe('healthz', () => {
    it('should return { status: "ok" }', () => {
      expect(appController.healthz()).toEqual({ status: 'ok' });
    });
  });
});
