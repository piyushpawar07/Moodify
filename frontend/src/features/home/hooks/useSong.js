import {getSong} from '../services/song.api';
import { useContext } from 'react';
import { songContext } from '../song.context';

export const useSong = () => {
    const context = useContext(songContext)
    const {song,setsong,loading,setloading} = context

    async function handleGetSong({mood}){
        setloading(true)
        try {
            const data = await getSong({mood})
            setsong(data.song)
        } finally {
            setloading(false)
        }
    }

    return ({song,setsong,loading,handleGetSong})
}