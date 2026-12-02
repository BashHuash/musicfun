type TrackDetailsAttributes = {
    title: string,
    lyrics: string | null,
}

export type TrackDetailsResource = {
    id: string
    attributes: TrackDetailsAttributes
}

type GetTrackDetailsOutput = {
    data: TrackDetailsResource
}

const prepareHeaders = () => {
    const apiKey = import.meta.env.VITE_API_KEY

    if ( apiKey ) {
        return {
            'api-key': apiKey,
        }
    }
}

export const getTrack = ( trackId: string ) => {
    const promise: Promise<GetTrackDetailsOutput> = fetch( 'https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + trackId, {
        headers: prepareHeaders()
    } ).then( response => response.json() )

    return promise
}

type TrackAttachment = {
    url: string
}

type TrackListItemAttributes = {
    title: string
    attachments: Array<TrackAttachment>
}

export type TrackListItemResource = {
    id: string,
    attributes: TrackListItemAttributes
}

type GetTrackListOutput = {
    data: Array<TrackListItemResource>
}

export const getTracks = () => {
    const promise: Promise<GetTrackListOutput> = fetch( 'https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
        headers: prepareHeaders()
    } ).then( response => response.json() )

    return promise
}