import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
    private songs: any[] = [];
    create(song) {
        this.songs.push(song);
        return song;
    }
    findAllSongs() {
        return this.songs;
    }
}
