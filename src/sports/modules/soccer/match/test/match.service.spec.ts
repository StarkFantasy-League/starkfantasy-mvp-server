import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { SoccerMatchService } from '../service/match.service';
import { SoccerMatchRepository } from '../repository/match.repository';
import { SoccerMatch, SoccerTeam } from '../../../../../schema';

describe('SoccerMatchService', () => {
  let service: SoccerMatchService;
  // let repository: SoccerMatchRepository;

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

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findByWeekRange: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SoccerMatchService,
        {
          provide: SoccerMatchRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<SoccerMatchService>(SoccerMatchService);
    // repository = module.get<SoccerMatchRepository>(SoccerMatchRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a soccer match successfully', async () => {
      const createResult = { insertId: 1, affectedRows: 1 };
      mockRepository.create.mockResolvedValue(createResult);

      const result = await service.create(mockMatch);

      expect(mockRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          id: mockMatch.id,
          homeTeamId: mockMatch.homeTeamId,
          awayTeamId: mockMatch.awayTeamId,
          matchDate: mockMatch.matchDate,
        }),
      );
      expect(result).toEqual(createResult);
    });

    it('should throw ConflictException when match ID already exists', async () => {
      const duplicateError = { code: '23505' };
      mockRepository.create.mockRejectedValue(duplicateError);

      await expect(service.create(mockMatch)).rejects.toThrow(
        ConflictException,
      );
      await expect(service.create(mockMatch)).rejects.toThrow(
        'The match ID already exists.',
      );
    });

    it('should throw original error for non-duplicate errors', async () => {
      const otherError = new Error('Database connection failed');
      mockRepository.create.mockRejectedValue(otherError);

      await expect(service.create(mockMatch)).rejects.toThrow(
        'Database connection failed',
      );
    });
  });

  describe('findAll', () => {
    it('should return all soccer matches', async () => {
      const matches = [mockMatch];
      mockRepository.findAll.mockResolvedValue(matches);

      const result = await service.findAll();

      expect(mockRepository.findAll).toHaveBeenCalled();
      expect(result).toEqual(matches);
    });
  });

  describe('findOne', () => {
    it('should return a soccer match by ID', async () => {
      mockRepository.findOne.mockResolvedValue(mockMatch);

      const result = await service.findOne('test-match-001');

      expect(mockRepository.findOne).toHaveBeenCalledWith('test-match-001');
      expect(result).toEqual(mockMatch);
    });

    it('should throw NotFoundException when match not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('non-existent')).rejects.toThrow(
        NotFoundException,
      );
      await expect(service.findOne('non-existent')).rejects.toThrow(
        'Match not found',
      );
    });
  });

  describe('update', () => {
    it('should update a soccer match successfully', async () => {
      const updateData = { matchDate: new Date('2025-08-10T16:00:00Z') };
      const updateResult = { affectedRows: 1 };

      mockRepository.findOne.mockResolvedValue(mockMatch);
      mockRepository.update.mockResolvedValue(updateResult);

      const result = await service.update('test-match-001', updateData);

      expect(mockRepository.findOne).toHaveBeenCalledWith('test-match-001');
      expect(mockRepository.update).toHaveBeenCalledWith(
        'test-match-001',
        updateData,
      );
      expect(result).toEqual(updateResult);
    });

    it('should throw NotFoundException when updating non-existent match', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update('non-existent', { matchDate: new Date() }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should delete a soccer match successfully', async () => {
      mockRepository.findOne.mockResolvedValue(mockMatch);
      mockRepository.delete.mockResolvedValue({ affectedRows: 1 });

      await service.delete('test-match-001');

      expect(mockRepository.findOne).toHaveBeenCalledWith('test-match-001');
      expect(mockRepository.delete).toHaveBeenCalledWith('test-match-001');
    });

    it('should throw NotFoundException when deleting non-existent match', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.delete('non-existent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findByWeek', () => {
    it('should return matches for current week', async () => {
      const weekMatches = [mockMatch];
      mockRepository.findByWeekRange.mockResolvedValue(weekMatches);

      const result = await service.findByWeek();

      expect(mockRepository.findByWeekRange).toHaveBeenCalled();
      expect(result).toEqual(weekMatches);
    });
  });
});
