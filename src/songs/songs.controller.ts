import { Controller , Delete, Get, Post, Put} from '@nestjs/common';


@Controller('songs')
export class SongsController {
    @Post()
    createSong() {
        return "This will create a song";
    }
    @Get()
    fildAllSongs() {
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
