import { useState } from "react";

export function useSelectedTrack() {
    const [ selectedTrackId, setSelectedTrackId ] = useState<null | string>( null )

    return {
        selectedTrackId,
        setSelectedTrackId
    }
}