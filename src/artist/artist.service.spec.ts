import { CreateArtistDto } from './dto/create-artist.dto';
import { ArtistService } from './artist.service';
import { PrismaService } from '../prisma/prisma.service';
import { Test, TestingModule } from '@nestjs/testing';
const artistId = '12345';

const artists: CreateArtistDto[] = [
  { id: artistId, name: 'Billie Elish', genre: 'Pop' },
  { id: artistId, name: 'The Weeknd', genre: 'Pop' },
  { id: artistId, name: 'Eminem', genre: 'Rap' },
];

const artist: CreateArtistDto = artists[0];

const dto: CreateArtistDto = {
  id: artistId,
  name: artist.name,
  genre: artist.genre,
};

const db = {
  artist: {
    findMany: jest.fn().mockResolvedValue([artists]),
    findUnique: jest.fn().mockResolvedValue(artist),
    create: jest.fn().mockResolvedValue(artist),
  },
};

describe('Artist Service', () => {
  let service: ArtistService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ArtistService],
      providers: [
        ArtistService,
        {
          provide: PrismaService,
          useValue: db,
        },
      ],
    }).compile();

    service = module.get<ArtistService>(ArtistService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an array of artists', async () => {
    expect(service.findAll()).resolves.toEqual([artists]);
  });

  it('should return a single artist by id', async () => {
    expect(service.findOne(artistId)).resolves.toEqual(artist);
  });

  it('should create a new artist', async () => {
    expect(service.create(dto)).resolves.toEqual(artist);
  });
});
