
import { useState } from "react";
import { songContext } from "./song.context";

export function SongContextprovider({children}){

    const [song, setsong] = useState({
        url: "https://ik.imagekit.io/92pscrlnu/cohort-2/moodify/songs/Bandobast__From__Baby_John____DOWNLOAD_MING__45NUi7poz.mp3",
        posterUrl: "https://ik.imagekit.io/92pscrlnu/cohort-2/moodify/posters/Bandobast__From__Baby_John____DOWNLOAD_MING__KUI7V7T3H.jpeg",
        title: "Bandobast (From \"Baby John\") [DOWNLOAD MING]",
        mood: "surprised",
    })
 
    const [loading, setloading] = useState(false)

    return(
        <songContext.Provider value={{song,setsong,loading,setloading}}>
            {children}
        </songContext.Provider>
    )

}


