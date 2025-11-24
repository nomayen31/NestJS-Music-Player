import { Body, Controller , Delete, Get, Post, Put} from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song/create-song.dto';


@Controller('songs')
export class SongsController {
    constructor(private readonly songsService: SongsService) {}
    @Post()
    createSong(@Body() createSongDto: CreateSongDto) {
        //create a new song in the db
        return this.songsService.create(createSongDto);
    }
    @Get()
    findAllSongs() {
        //fetch all the songs in the db 
        this.songsService.findAllSongs();
        return "This will return all songs";
    }
    @Get(':id')
    findOneSong() {
        return "This will return one song";
    }
    @Put(':id')
    updateSong() {
        return "This will update a song";
    }
    @Delete(':id')
    deleteSong() {
        return "This will delete a song";
    }
}
