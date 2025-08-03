/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { SoccerMatchController } from '../controllers/match.controller';
import { SoccerMatchService } from '../service/match.service';
import { SoccerMatch, SoccerTeam } from '../../../../../schema';

describe('SoccerMatchController', () => {
  let controller: SoccerMatchController;
  let service: SoccerMatchService;

  const mockHomeTeam: SoccerTeam = {
    id: 'team-001',
    name: 'Home Team',
    image_path: '/images/home-team.png',
    players: [],
  };

  const mockAwayTeam: SoccerTeam = {
    id: 'team-002',
    name: 'Away Team',
    image_path: '/images/away-team.png',
    players: [],
  };

  const mockMatch: SoccerMatch = {
    id: 'test-match-001',
    homeTeamId: 'team-001',
    awayTeamId: 'team-002',
    matchDate: new Date('2025-08-10T15:00:00Z'),
    homeTeam: mockHomeTeam,
    awayTeam: mockAwayTeam,
    pool: null,
  };

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findByWeek: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SoccerMatchController],
      providers: [
        {
          provide: SoccerMatchService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<SoccerMatchController>(SoccerMatchController);
    service = module.get<SoccerMatchService>(SoccerMatchService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a soccer match', async () => {
      const createResult = { insertId: 1, affectedRows: 1 };
      mockService.create.mockResolvedValue(createResult);

      const result = await controller.create(mockMatch);

      expect(service.create).toHaveBeenCalledWith(mockMatch);
      expect(result).toEqual(createResult);
    });
  });

  describe('findAll', () => {
    it('should return all soccer matches', async () => {
      const matches = [mockMatch];
      mockService.findAll.mockResolvedValue(matches);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(matches);
    });
  });

  describe('findOne', () => {
    it('should return a soccer match by ID', async () => {
      mockService.findOne.mockResolvedValue(mockMatch);

      const result = await controller.findOne('test-match-001');

      expect(service.findOne).toHaveBeenCalledWith('test-match-001');
      expect(result).toEqual(mockMatch);
    });
  });

  describe('update', () => {
    it('should update a soccer match', async () => {
      const updateData = { matchDate: new Date('2025-08-10T16:00:00Z') };
      const updateResult = { affectedRows: 1 };
      mockService.update.mockResolvedValue(updateResult);

      const result = await controller.update('test-match-001', updateData);

      expect(service.update).toHaveBeenCalledWith('test-match-001', updateData);
      expect(result).toEqual(updateResult);
    });
  });

  describe('delete', () => {
    it('should delete a soccer match', async () => {
      mockService.delete.mockResolvedValue(undefined);

      const result = await controller.delete('test-match-001');

      expect(service.delete).toHaveBeenCalledWith('test-match-001');
      expect(result).toBeUndefined();
    });
  });

  describe('findByWeek', () => {
    it('should return matches for current week', async () => {
      const weekMatches = [mockMatch];
      mockService.findByWeek.mockResolvedValue(weekMatches);

      const result = await controller.findByWeek();

      expect(service.findByWeek).toHaveBeenCalled();
      expect(result).toEqual(weekMatches);
    });
  });
});
