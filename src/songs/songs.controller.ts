import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song/create-song.dto';
import { CustomParseIntPipe } from 'src/Common/pipes/custom-parse-int.pipe';


@Controller('songs')
export class SongsController {
    constructor(private readonly songsService: SongsService) { }
    @Post()
    createSong(@Body() createSongDto: CreateSongDto) {
        //create a new song in the db
        return this.songsService.create(createSongDto);
    }
    @Get()
    findAllSongs() {
        try {
            return this.songsService.findAllSongs();
        } catch (error) {
            throw new HttpException(
                {
                    message: 'Failed to fetch songs',
                    error: error.message,
                },
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
    }

    @Get(':id')
    findOneSong(@Param('id', CustomParseIntPipe) id: number) {
        return {
            message: `Song fetched successfully`,
            id: id,
        };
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
