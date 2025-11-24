import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
    private songs: any[] = [];
    create(song) {
        this.songs.push(song);
        return song;
    }
    findAllSongs() {
        if (this.songs.length === 0) {
            throw new HttpException(
                {
                    status: HttpStatus.NOT_FOUND,
                    message: 'Song list is empty',
                    timestamp: new Date().toISOString(),
                    path: '/songs',
                },
                HttpStatus.NOT_FOUND,
            );
        }

        return this.songs;
    }
}
