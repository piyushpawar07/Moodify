import {getSong} from '../services/song.api';
import { useContext } from 'react';
import { songContext } from '../song.context';

export const useSong = () => {
    const context = useContext(songContext)
    const {song,setsong,loading,setloading} = context

    async function handleGetSong({mood}){
        setloading(true)
        const data = await getSong({mood})
        console.log("Fetched Song:", data.song);
        setsong(data.song)
        setloading(false)
    }

    return ({song,setsong,loading,handleGetSong})
}