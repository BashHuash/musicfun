import { useTrackDetail } from "../bll/useTrackDetail.tsx";
import styles from "./TrackDetail.module.css"

type Props = {
    selectedTrackId: string | null
}

export function TrackDetail( props: Props ) {
    const { trackDetails } = useTrackDetail( props.selectedTrackId )

    return <div className={styles.track}>
        <h2>Details</h2>
        { !trackDetails && !props.selectedTrackId && 'Track is not selected' }
        { !trackDetails && props.selectedTrackId && 'Loading...' }
        { trackDetails && props.selectedTrackId && trackDetails.id !== props.selectedTrackId && 'Loading...' }
        { trackDetails && <div>
            <h3>{ trackDetails.attributes.title }</h3>
            <h4>Lyrics</h4>
            <p>
                { trackDetails.attributes.lyrics ?? 'no lyrics' }
            </p>
        </div>
        }
    </div>
}