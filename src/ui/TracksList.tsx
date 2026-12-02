import { TrackItem } from "./TrackItem.tsx";
import { useTracks } from "../bll/useTracks.tsx";
import styles from './TracksList.module.css'

type Props = {
    selectedTrackId: string | null
    onTrackSelected: ( trackId: string | null ) => void
}

export function TracksList( props: Props ) {
    const { tracks } = useTracks()

    if ( tracks === null ) {
        return (
            <div>
                <span>Loading...</span>
            </div>
        )
    }

    if ( tracks.length === 0 ) {
        return (
            <div>
                <span>No tracks</span>
            </div>
        )
    }

    const onResetHandler = () => {
        props.onTrackSelected( null );
    }

    return (
        <div>
            <button onClick={ onResetHandler }>reset</button>
            <hr/>
            <ul className={ styles.tracks }>
                { tracks.map( ( track ) => {
                    return (
                        <TrackItem key={ track.id }
                                   track={ track }
                                   isSelected={ track.id === props.selectedTrackId }
                                   onTrackSelected={ props.onTrackSelected }
                        />
                    )
                } ) }
            </ul>
        </div>
    )
}