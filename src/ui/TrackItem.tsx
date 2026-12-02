import type { TrackListItemResource } from "../dal/api.ts";
import styles from './TracksList.module.css'
import clsx from "clsx";

type Props = {
    isSelected: boolean
    onTrackSelected: ( trackId: string ) => void
    track: TrackListItemResource
}

export function TrackItem( props: Props ) {
    const className = clsx({
        [styles.track]: true,
        [styles.selected]: props.isSelected,
    })

    return (
        <li className={className}>
            <div onClick={ () => {
                props.onTrackSelected( props.track.id )
            } }>{ props.track.attributes.title }</div>
            <audio controls src={ props.track.attributes.attachments[0].url }></audio>
        </li>
    )
}